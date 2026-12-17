import { Router } from 'express';
import crypto from 'crypto';
import { sql } from '../db/index.js';
import { requireAuth } from './auth.js';
import { upload } from '../config/cloudinary.js';

const router = Router();
const genCode = (prefix) => `${prefix}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

async function requireBuilder(req, res, next) {
  if (req.user?.role !== 'builder') {
    return res.status(403).json({ error: 'Builder access required' });
  }
  const rows = await sql`
    SELECT b.*, t.area_name AS territory_name, t.city, t.state
    FROM builders b
    LEFT JOIN territories t ON b.territory_id = t.id
    WHERE b.user_id = ${req.user.id} AND b.account_status = 'Active'
    LIMIT 1
  `;
  if (!rows[0]) {
    return res.status(403).json({ error: 'Builder account is not active or not approved' });
  }
  req.builder = rows[0];
  next();
}

router.use(requireAuth, requireBuilder);

router.get('/dashboard', async (req, res) => {
  const bId = req.builder.id;
  const [avail, assigned, quotes] = await Promise.all([
    sql`SELECT COUNT(*)::int AS count FROM construction_projects WHERE publication_status = 'Published'`,
    sql`SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE status = 'In Progress')::int AS ongoing, COUNT(*) FILTER (WHERE status = 'Completed')::int AS completed FROM construction_projects WHERE builder_id = ${bId}`,
    sql`SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE status IN ('Submitted', 'Under Review'))::int AS pending FROM quotations WHERE builder_id = ${bId}`,
  ]);

  const latestAvailable = await sql`
    SELECT id, project_code, project_name, property_type, location, built_up_area, quotation_deadline, publication_status, image_url
    FROM construction_projects
    WHERE publication_status = 'Published'
    ORDER BY created_at DESC LIMIT 3
  `;

  const recentAssigned = await sql`
    SELECT id, project_code, project_name, location, status, start_date
    FROM construction_projects
    WHERE builder_id = ${bId}
    ORDER BY created_at DESC LIMIT 5
  `;

  const notifications = await sql`
    SELECT * FROM notifications
    WHERE target_role IN ('all', 'builder')
    ORDER BY created_at DESC LIMIT 5
  `;

  res.json({
    builder: req.builder,
    stats: {
      availableProjects: avail[0].count,
      assignedProjects: assigned[0].total,
      submittedQuotations: quotes[0].total,
      pendingQuotations: quotes[0].pending,
      ongoingProjects: assigned[0].ongoing,
      completedProjects: assigned[0].completed,
    },
    latestAvailable,
    recentAssigned,
    notifications,
  });
});

router.get('/available-projects', async (req, res) => {
  const bId = req.builder.id;
  const projects = await sql`
    SELECT p.id, p.project_code, p.project_name, p.property_type, p.location, p.plot_area,
           p.built_up_area, p.floors, p.quotation_deadline, p.publication_status, p.image_url, p.description, p.created_at,
           q.id AS my_quotation_id, q.quotation_code AS my_quotation_code, q.status AS my_quotation_status
    FROM construction_projects p
    LEFT JOIN quotations q ON q.project_id = p.id AND q.builder_id = ${bId}
    WHERE p.publication_status = 'Published'
    ORDER BY p.created_at DESC
  `;
  res.json(projects);
});

router.get('/available-projects/:id', async (req, res) => {
  const bId = req.builder.id;
  const rows = await sql`
    SELECT p.id, p.project_code, p.project_name, p.property_type, p.location, p.plot_area,
           p.built_up_area, p.floors, p.quotation_deadline, p.publication_status, p.image_url, p.description,
           q.id AS my_quotation_id, q.quotation_code AS my_quotation_code, q.status AS my_quotation_status
    FROM construction_projects p
    LEFT JOIN quotations q ON q.project_id = p.id AND q.builder_id = ${bId}
    WHERE p.id = ${req.params.id} AND p.publication_status = 'Published'
    LIMIT 1
  `;
  if (!rows[0]) return res.status(404).json({ error: 'Project not found or not available' });
  res.json(rows[0]);
});

router.get('/assigned-projects', async (req, res) => {
  const rows = await sql`
    SELECT * FROM construction_projects
    WHERE builder_id = ${req.builder.id}
    ORDER BY created_at DESC
  `;
  res.json(rows);
});

router.get('/assigned-projects/:id', async (req, res) => {
  const rows = await sql`
    SELECT * FROM construction_projects
    WHERE id = ${req.params.id} AND builder_id = ${req.builder.id}
    LIMIT 1
  `;
  if (!rows[0]) return res.status(404).json({ error: 'Assigned project not found' });
  res.json(rows[0]);
});

router.patch('/assigned-projects/:id/progress', upload.array('proofs', 5), async (req, res) => {
  const { progress_percent, current_stage, status } = req.body;
  const existing = await sql`
    SELECT * FROM construction_projects
    WHERE id = ${req.params.id} AND builder_id = ${req.builder.id}
    LIMIT 1
  `;
  if (!existing[0]) return res.status(404).json({ error: 'Assigned project not found' });

  const newProofs = (req.files || []).map((f) => f.path);
  const existingProofs = Array.isArray(existing[0].proof_urls) ? existing[0].proof_urls : [];
  const mergedProofs = [...existingProofs, ...newProofs];

  const rows = await sql`
    UPDATE construction_projects
    SET progress_percent = COALESCE(${progress_percent !== undefined ? Number(progress_percent) : null}, progress_percent),
        current_stage = COALESCE(${current_stage || null}, current_stage),
        status = COALESCE(${status || null}, status),
        proof_urls = ${JSON.stringify(mergedProofs)}::jsonb
    WHERE id = ${req.params.id} AND builder_id = ${req.builder.id}
    RETURNING *
  `;

  const inspCode = genCode('INS');
  await sql`
    INSERT INTO quality_inspections (inspection_code, project_id, stage, inspector_name, status, remarks)
    VALUES (${inspCode}, ${existing[0].id}, ${rows[0].current_stage}, ${req.builder.company_name}, 'Pending Inspection', ${`Progress updated to ${rows[0].progress_percent}%`})
  `;

  await sql`
    INSERT INTO notifications (target_role, title, message, category)
    VALUES ('admin', 'Quality Inspection Pending', ${`Builder updated ${existing[0].project_code} (${rows[0].current_stage} — ${rows[0].progress_percent}%). Ready for inspection.`}, 'Quality Inspection')
  `;

  res.json(rows[0]);
});

router.get('/quotations', async (req, res) => {
  const rows = await sql`
    SELECT q.*, p.project_code, p.project_name, p.location
    FROM quotations q
    LEFT JOIN construction_projects p ON q.project_id = p.id
    WHERE q.builder_id = ${req.builder.id}
    ORDER BY q.created_at DESC
  `;
  res.json(rows);
});

router.get('/quotations/:id', async (req, res) => {
  const rows = await sql`
    SELECT q.*, p.project_code, p.project_name, p.location
    FROM quotations q
    LEFT JOIN construction_projects p ON q.project_id = p.id
    WHERE q.id = ${req.params.id} AND q.builder_id = ${req.builder.id}
    LIMIT 1
  `;
  if (!rows[0]) return res.status(404).json({ error: 'Quotation not found' });
  res.json(rows[0]);
});

router.post('/quotations', upload.single('document'), async (req, res) => {
  const { project_id, area_sqft, rate_per_sqft, total_value, duration_days, remarks, status } = req.body;
  if (!project_id || !total_value) {
    return res.status(400).json({ error: 'Project and quotation amount are required' });
  }

  const existing = await sql`
    SELECT id FROM quotations WHERE project_id = ${project_id} AND builder_id = ${req.builder.id} LIMIT 1
  `;
  if (existing[0]) {
    return res.status(409).json({ error: 'You have already submitted a quotation for this project' });
  }

  const proj = await sql`SELECT customer_name FROM construction_projects WHERE id = ${project_id} LIMIT 1`;
  const code = genCode('QT');
  const documentUrl = req.file?.path || '';

  const rows = await sql`
    INSERT INTO quotations (
      quotation_code, project_id, builder_id, customer_name, builder_name,
      area_sqft, rate_per_sqft, total_value, duration_days, remarks, document_url, status
    ) VALUES (
      ${code}, ${project_id}, ${req.builder.id}, ${proj[0]?.customer_name || 'Confidential'}, ${req.builder.company_name},
      ${Number(area_sqft) || 0}, ${Number(rate_per_sqft) || 0}, ${Number(total_value)}, ${Number(duration_days) || 180}, ${remarks || ''}, ${documentUrl}, ${status || 'Submitted'}
    )
    RETURNING *
  `;
  res.status(201).json(rows[0]);
});

router.get('/materials', async (_req, res) => {
  res.json(await sql`SELECT * FROM approved_materials ORDER BY created_at DESC`);
});

router.get('/notifications', async (_req, res) => {
  const rows = await sql`
    SELECT * FROM notifications
    WHERE target_role IN ('all', 'builder')
    ORDER BY created_at DESC
  `;
  res.json(rows);
});

router.patch('/notifications/:id/read', async (req, res) => {
  const rows = await sql`UPDATE notifications SET is_read = TRUE WHERE id = ${req.params.id} RETURNING *`;
  res.json(rows[0]);
});

router.get('/profile', (req, res) => {
  res.json(req.builder);
});

export default router;
