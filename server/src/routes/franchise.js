import { Router } from 'express';
import crypto from 'crypto';
import { sql } from '../db/index.js';
import { requireAuth } from './auth.js';

const router = Router();
const genCode = (prefix) => `${prefix}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

async function requireFranchise(req, res, next) {
  if (req.user?.role !== 'franchise') {
    return res.status(403).json({ error: 'Franchise Partner access required' });
  }
  const rows = await sql`
    SELECT f.*, t.territory_code, t.state, t.district, t.city, t.area_name, t.pincodes
    FROM franchises f
    LEFT JOIN territories t ON f.territory_id = t.id
    WHERE f.user_id = ${req.user.id} AND f.account_status = 'Active'
    LIMIT 1
  `;
  if (!rows[0]) {
    return res.status(403).json({ error: 'Franchise account is not active or not found' });
  }
  req.franchise = rows[0];
  next();
}

router.use(requireAuth, requireFranchise);

router.get('/dashboard', async (req, res) => {
  const fId = req.franchise.id;
  const [leads, projects, commissions] = await Promise.all([
    sql`SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE lead_source = 'Company')::int AS company_leads, COUNT(*) FILTER (WHERE lead_source = 'Franchise')::int AS independent_leads, COUNT(*) FILTER (WHERE status = 'Converted')::int AS converted FROM construction_enquiries WHERE assigned_franchise_id = ${fId}`,
    sql`SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE status = 'In Progress')::int AS active, COUNT(*) FILTER (WHERE status = 'Completed')::int AS completed, COALESCE(SUM(project_value),0)::numeric AS business_value FROM construction_projects WHERE franchise_id = ${fId}`,
    sql`SELECT COALESCE(SUM(commission_amount),0)::numeric AS approved, COALESCE(SUM(amount_paid),0)::numeric AS received FROM commissions WHERE franchise_id = ${fId}`,
  ]);

  res.json({
    franchise: req.franchise,
    stats: {
      totalLeads: leads[0].total,
      companyLeads: leads[0].company_leads,
      independentLeads: leads[0].independent_leads,
      convertedLeads: leads[0].converted,
      activeProjects: projects[0].active,
      completedProjects: projects[0].completed,
      totalBusiness: Number(projects[0].business_value),
      approvedCommission: Number(commissions[0].approved),
      receivedCommission: Number(commissions[0].received),
      outstandingCommission: Number(commissions[0].approved) - Number(commissions[0].received),
    },
  });
});

router.get('/territory', async (req, res) => {
  if (req.franchise.territory_code) {
    return res.json(req.franchise);
  }
  // Self-heal if approved before territory_id linking was added
  const apps = await sql`
    SELECT territory, city, state FROM franchise_applications
    WHERE email = ${req.franchise.email} AND status = 'approved'
    ORDER BY created_at DESC LIMIT 1
  `;
  const app = apps[0];
  if (app) {
    const codeMatch = (app.territory || '').match(/\((TER-[A-Z0-9]+)\)/i);
    let tRows = [];
    if (codeMatch) {
      tRows = await sql`SELECT * FROM territories WHERE territory_code = ${codeMatch[1]} LIMIT 1`;
    } else if (app.city || app.state) {
      tRows = await sql`
        SELECT * FROM territories
        WHERE (${app.city || ''} != '' AND LOWER(city) = LOWER(${app.city || ''}))
           OR (${app.state || ''} != '' AND LOWER(state) = LOWER(${app.state || ''}))
        LIMIT 1
      `;
    }
    if (tRows[0]) {
      await sql`UPDATE franchises SET territory_id = ${tRows[0].id} WHERE id = ${req.franchise.id}`;
      return res.json({ ...req.franchise, ...tRows[0] });
    }
  }
  return res.json(req.franchise);
});

router.get('/leads', async (req, res) => {
  const rows = await sql`
    SELECT * FROM construction_enquiries
    WHERE assigned_franchise_id = ${req.franchise.id}
    ORDER BY created_at DESC
  `;
  res.json(rows);
});

router.post('/customers', async (req, res) => {
  const { full_name, mobile, email, location, property_type, plot_area, built_up_area, floors, package_name, estimated_budget, notes } = req.body;
  const ref = genCode('UB-FL');
  const rows = await sql`
    INSERT INTO construction_enquiries (
      reference_id, full_name, mobile, email, location, property_type,
      plot_area, built_up_area, floors, package_name, estimated_budget, notes,
      lead_source, status, assigned_franchise_id, territory_id
    ) VALUES (
      ${ref}, ${full_name}, ${mobile}, ${email}, ${location}, ${property_type || 'Independent House'},
      ${plot_area || ''}, ${built_up_area || ''}, ${floors || ''}, ${package_name || 'Premium'}, ${estimated_budget || 0}, ${notes || ''},
      'Franchise', 'New', ${req.franchise.id}, ${req.franchise.territory_id}
    )
    RETURNING *
  `;
  res.status(201).json(rows[0]);
});

router.get('/projects', async (req, res) => {
  const rows = await sql`
    SELECT p.*, b.company_name AS builder_name
    FROM construction_projects p
    LEFT JOIN builders b ON p.builder_id = b.id
    WHERE p.franchise_id = ${req.franchise.id}
    ORDER BY p.created_at DESC
  `;
  res.json(rows);
});

router.get('/builders', async (req, res) => {
  const rows = await sql`
    SELECT id, builder_code, builder_name, company_name, mobile, email, experience_years, operating_area, account_status
    FROM builders
    WHERE territory_id = ${req.franchise.territory_id}
    ORDER BY created_at DESC
  `;
  res.json(rows);
});

router.get('/quotations', async (req, res) => {
  const rows = await sql`
    SELECT q.*, p.project_code, p.project_name, p.location
    FROM quotations q
    INNER JOIN construction_projects p ON q.project_id = p.id
    WHERE p.franchise_id = ${req.franchise.id}
    ORDER BY q.created_at DESC
  `;
  res.json(rows);
});

router.get('/commissions', async (req, res) => {
  const rows = await sql`
    SELECT c.*, p.project_name
    FROM commissions c
    LEFT JOIN construction_projects p ON c.project_id = p.id
    WHERE c.franchise_id = ${req.franchise.id}
    ORDER BY c.created_at DESC
  `;
  res.json(rows);
});

router.get('/payments', async (req, res) => {
  const codePattern = `%${req.franchise.franchise_code}%`;
  const namePattern = `%${req.franchise.partner_name}%`;
  const rows = await sql`
    SELECT * FROM payments
    WHERE party_name ILIKE ${codePattern} OR party_name ILIKE ${namePattern}
    ORDER BY created_at DESC
  `;
  res.json(rows);
});

router.get('/reports', async (req, res) => {
  const codePattern = `%${req.franchise.franchise_code}%`;
  const namePattern = `%${req.franchise.partner_name}%`;
  const rows = await sql`
    SELECT transaction_code, transaction_type, party_name, amount, payment_method, status, created_at
    FROM payments
    WHERE party_name ILIKE ${codePattern} OR party_name ILIKE ${namePattern}
    ORDER BY created_at DESC
  `;
  res.json(rows);
});

router.get('/materials', async (_req, res) => {
  res.json(await sql`SELECT * FROM approved_materials ORDER BY created_at DESC`);
});

router.get('/marketing', async (_req, res) => {
  res.json(await sql`SELECT * FROM marketing_materials ORDER BY created_at DESC`);
});

router.get('/notifications', async (_req, res) => {
  res.json(await sql`SELECT * FROM notifications WHERE target_role IN ('all', 'franchise') ORDER BY created_at DESC`);
});

router.get('/support', async (req, res) => {
  res.json(await sql`SELECT * FROM support_tickets WHERE franchise_id = ${req.franchise.id} ORDER BY created_at DESC`);
});

router.post('/support', async (req, res) => {
  const { subject, category, priority, description } = req.body;
  const code = genCode('TKT');
  const rows = await sql`
    INSERT INTO support_tickets (ticket_code, franchise_id, subject, category, priority, description)
    VALUES (${code}, ${req.franchise.id}, ${subject}, ${category}, ${priority || 'Normal'}, ${description})
    RETURNING *
  `;
  res.status(201).json(rows[0]);
});

export default router;
