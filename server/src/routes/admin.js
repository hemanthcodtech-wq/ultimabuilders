import { Router } from 'express';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { sql } from '../db/index.js';
import { requireAuth } from './auth.js';
import { sendMail } from '../config/mailer.js';
import { upload } from '../config/cloudinary.js';

const router = Router();
const genCode = (prefix) => `${prefix}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
}

router.use(requireAuth, requireAdmin);

// Dashboard KPIs & Charts
router.get('/dashboard', async (_req, res) => {
  const [enquiries, franchises, pendingFranchises, territories, builders, pendingBuilders, projects, commissions, payments, claims] =
    await Promise.all([
      sql`SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE status = 'New')::int AS new_count FROM construction_enquiries`,
      sql`SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE account_status = 'Active')::int AS active_count FROM franchises`,
      sql`SELECT COUNT(*)::int AS count FROM franchise_applications WHERE status = 'pending_review'`,
      sql`SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE status = 'Available')::int AS available_count FROM territories`,
      sql`SELECT COUNT(*)::int AS total FROM builders`,
      sql`SELECT COUNT(*)::int AS count FROM builder_registrations WHERE status = 'pending_verification'`,
      sql`SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE status = 'In Progress')::int AS active_count, COUNT(*) FILTER (WHERE status = 'Completed')::int AS completed_count, COUNT(*) FILTER (WHERE status = 'Delayed')::int AS delayed_count FROM construction_projects`,
      sql`SELECT COALESCE(SUM(commission_amount),0)::numeric AS total_calc, COALESCE(SUM(amount_paid),0)::numeric AS total_paid FROM commissions`,
      sql`SELECT COALESCE(SUM(amount),0)::numeric AS total_revenue FROM payments WHERE status = 'Successful'`,
      sql`SELECT COUNT(*)::int AS count FROM claims WHERE status = 'Under Review'`,
    ]);

  const recentEnquiries = await sql`SELECT id, reference_id, full_name, location, status, created_at FROM construction_enquiries ORDER BY created_at DESC LIMIT 5`;
  const recentFranchiseApps = await sql`SELECT id, reference_id, full_name, city, status, created_at FROM franchise_applications ORDER BY created_at DESC LIMIT 5`;

  res.json({
    stats: {
      totalCustomers: enquiries[0].total,
      newEnquiries: enquiries[0].new_count,
      totalFranchises: franchises[0].total,
      activeFranchises: franchises[0].active_count,
      pendingFranchiseApps: pendingFranchises[0].count,
      totalTerritories: territories[0].total,
      availableTerritories: territories[0].available_count,
      registeredBuilders: builders[0].total,
      pendingBuilderApps: pendingBuilders[0].count,
      activeProjects: projects[0].active_count,
      completedProjects: projects[0].completed_count,
      delayedProjects: projects[0].delayed_count,
      totalRevenue: Number(payments[0].total_revenue),
      commissionsPayable: Number(commissions[0].total_calc) - Number(commissions[0].total_paid),
      commissionsPaid: Number(commissions[0].total_paid),
      pendingClaims: claims[0].count,
    },
    recentEnquiries,
    recentFranchiseApps,
  });
});

// Customers & Leads
router.get('/leads', async (_req, res) => {
  const rows = await sql`SELECT * FROM construction_enquiries ORDER BY created_at DESC`;
  res.json(rows);
});

router.patch('/leads/:id', async (req, res) => {
  const { status, assigned_franchise_id, lead_source } = req.body;
  const rows = await sql`
    UPDATE construction_enquiries
    SET status = COALESCE(${status}, status),
        assigned_franchise_id = COALESCE(${assigned_franchise_id}, assigned_franchise_id),
        lead_source = COALESCE(${lead_source}, lead_source)
    WHERE id = ${req.params.id}
    RETURNING *
  `;
  res.json(rows[0]);
});

router.post('/leads/:id/convert', async (req, res) => {
  const { franchise_id, project_name, publish_to_builders } = req.body;
  const leadRows = await sql`SELECT * FROM construction_enquiries WHERE id = ${req.params.id} LIMIT 1`;
  const lead = leadRows[0];
  if (!lead) return res.status(404).json({ error: 'Lead not found' });

  await sql`
    UPDATE construction_enquiries
    SET status = 'Converted',
        assigned_franchise_id = ${franchise_id || lead.assigned_franchise_id || null}
    WHERE id = ${lead.id}
  `;

  const code = genCode('PRJ');
  const projRows = await sql`
    INSERT INTO construction_projects (
      project_code, project_name, customer_name, franchise_id, location,
      property_type, plot_area, built_up_area, floors, publication_status, status
    ) VALUES (
      ${code},
      ${project_name || `${lead.full_name} — ${lead.property_type}`},
      ${lead.full_name},
      ${franchise_id || lead.assigned_franchise_id || null},
      ${lead.location},
      ${lead.property_type || 'Residential'},
      ${lead.plot_area || ''},
      ${lead.built_up_area || ''},
      ${lead.floors || ''},
      ${publish_to_builders ? 'Published' : 'Draft'},
      'Upcoming'
    )
    RETURNING *
  `;

  await sql`
    INSERT INTO notifications (target_role, title, message, category)
    VALUES ('franchise', 'New Lead & Project Assigned', ${`Project ${code} (${lead.full_name} — ${lead.location}) has been assigned to your territory.`}, 'New Lead Assignment')
  `;

  if (publish_to_builders) {
    await sql`
      INSERT INTO notifications (target_role, title, message, category)
      VALUES ('builder', 'New Available Project', ${`New project ${code} in ${lead.location} is open for quotations.`}, 'New Project')
    `;
  }

  res.status(201).json(projRows[0]);
});

// Franchises & Applications
router.get('/franchises', async (_req, res) => {
  const partners = await sql`
    SELECT f.*, t.area_name AS territory_name, t.city
    FROM franchises f
    LEFT JOIN territories t ON f.territory_id = t.id
    ORDER BY f.created_at DESC
  `;
  const applications = await sql`SELECT * FROM franchise_applications ORDER BY created_at DESC`;
  res.json({ partners, applications });
});

router.patch('/franchises/applications/:id', async (req, res) => {
  const { status } = req.body;
  const rows = await sql`
    UPDATE franchise_applications SET status = ${status} WHERE id = ${req.params.id} RETURNING *
  `;
  const app = rows[0];
  if (!app) return res.status(404).json({ error: 'Application not found' });

  if (status === 'approved') {
    const tempPassword = `Ultima@${crypto.randomBytes(3).toString('hex')}`;
    const passwordHash = await bcrypt.hash(tempPassword, 10);

    const userRows = await sql`
      INSERT INTO users (name, email, password_hash, role, status)
      VALUES (${app.full_name}, ${app.email}, ${passwordHash}, 'franchise', 'active')
      ON CONFLICT (email) DO UPDATE
      SET password_hash = EXCLUDED.password_hash, status = 'active'
      RETURNING id
    `;

    // Match selected territory from application
    const codeMatch = (app.territory || '').match(/\((TER-[A-Z0-9]+)\)/i);
    let matchedTerritoryId = null;
    if (codeMatch) {
      const tRows = await sql`SELECT id FROM territories WHERE territory_code = ${codeMatch[1]} LIMIT 1`;
      matchedTerritoryId = tRows[0]?.id || null;
    } else if (app.city || app.state) {
      const tRows = await sql`
        SELECT id FROM territories
        WHERE (${app.city || ''} != '' AND LOWER(city) = LOWER(${app.city || ''}))
           OR (${app.state || ''} != '' AND LOWER(state) = LOWER(${app.state || ''}))
        LIMIT 1
      `;
      matchedTerritoryId = tRows[0]?.id || null;
    }

    if (matchedTerritoryId) {
      await sql`UPDATE territories SET status = 'Allotted' WHERE id = ${matchedTerritoryId}`;
    }

    const franchiseCode = genCode('FR');
    await sql`
      INSERT INTO franchises (franchise_code, user_id, partner_name, business_name, mobile, email, territory_id, office_space, fee_status, account_status)
      VALUES (${franchiseCode}, ${userRows[0].id}, ${app.full_name}, ${app.territory || app.city || 'Franchise Partner'}, ${app.mobile}, ${app.email}, ${matchedTerritoryId}, ${app.office_space || ''}, 'Verified', 'Active')
      ON CONFLICT (email) DO UPDATE
      SET account_status = 'Active',
          territory_id = COALESCE(EXCLUDED.territory_id, franchises.territory_id)
    `;

    const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
    await sendMail({
      to: app.email,
      subject: 'ULTIMA BUILDERS — Franchise Application Approved',
      html: `
        <div style="font-family: Arial, sans-serif; color: #12372A; max-width: 600px;">
          <h2>Congratulations, ${app.full_name}!</h2>
          <p>Your ULTIMA BUILDERS franchise application (Ref: <strong>${app.reference_id}</strong>) has been approved.</p>
          <p><strong>Login Portal:</strong> <a href="${clientUrl}/franchise/login">${clientUrl}/franchise/login</a></p>
          <p><strong>Email:</strong> ${app.email}</p>
          <p><strong>Temporary Password:</strong> ${tempPassword}</p>
          <p>For security, please change your password immediately by clicking <strong>Forgot Password</strong> on the login page.</p>
        </div>
      `,
    });
  }

  res.json(app);
});

// Territories
router.get('/territories', async (_req, res) => {
  const rows = await sql`SELECT * FROM territories ORDER BY created_at DESC`;
  res.json(rows);
});

router.post('/territories', async (req, res) => {
  const { state, district, city, area_name, pincodes, status } = req.body;
  const code = genCode('TER');
  const rows = await sql`
    INSERT INTO territories (territory_code, state, district, city, area_name, pincodes, status)
    VALUES (${code}, ${state}, ${district}, ${city}, ${area_name}, ${pincodes || ''}, ${status || 'Available'})
    RETURNING *
  `;
  res.status(201).json(rows[0]);
});

router.patch('/projects/:id', upload.single('image'), async (req, res) => {
  const { project_name, customer_name, location, built_up_area, floors, progress_percent, status, publication_status } = req.body;
  const imageUrl = req.file?.path || null;
  const rows = await sql`
    UPDATE construction_projects
    SET project_name = COALESCE(${project_name || null}, project_name),
        customer_name = COALESCE(${customer_name || null}, customer_name),
        location = COALESCE(${location || null}, location),
        built_up_area = COALESCE(${built_up_area ?? null}, built_up_area),
        floors = COALESCE(${floors ?? null}, floors),
        progress_percent = COALESCE(${progress_percent !== undefined ? Number(progress_percent) : null}, progress_percent),
        status = COALESCE(${status || null}, status),
        publication_status = COALESCE(${publication_status || null}, publication_status),
        image_url = COALESCE(${imageUrl}, image_url)
    WHERE id = ${req.params.id}
    RETURNING *
  `;
  res.json(rows[0]);
});

// Builders & Applications
router.get('/builders', async (_req, res) => {
  const builders = await sql`SELECT * FROM builders ORDER BY created_at DESC`;
  const applications = await sql`SELECT * FROM builder_registrations ORDER BY created_at DESC`;
  res.json({ builders, applications });
});

router.patch('/builders/applications/:id', async (req, res) => {
  const { status } = req.body;
  const rows = await sql`
    UPDATE builder_registrations SET status = ${status} WHERE id = ${req.params.id} RETURNING *
  `;
  const app = rows[0];
  if (!app) return res.status(404).json({ error: 'Builder application not found' });

  if (status === 'approved') {
    const tempPassword = `Ultima@${crypto.randomBytes(3).toString('hex')}`;
    const passwordHash = await bcrypt.hash(tempPassword, 10);

    const userRows = await sql`
      INSERT INTO users (name, email, password_hash, role, status)
      VALUES (${app.full_name}, ${app.email}, ${passwordHash}, 'builder', 'active')
      ON CONFLICT (email) DO UPDATE
      SET password_hash = EXCLUDED.password_hash, status = 'active'
      RETURNING id
    `;

    let matchedTerritoryId = null;
    if (app.city || app.state) {
      const tRows = await sql`
        SELECT id FROM territories
        WHERE (${app.city || ''} != '' AND LOWER(city) = LOWER(${app.city || ''}))
           OR (${app.state || ''} != '' AND LOWER(state) = LOWER(${app.state || ''}))
        LIMIT 1
      `;
      matchedTerritoryId = tRows[0]?.id || null;
    }

    const builderCode = genCode('BLD');
    await sql`
      INSERT INTO builders (builder_code, user_id, builder_name, company_name, mobile, email, operating_area, territory_id, deposit_status, account_status)
      VALUES (${builderCode}, ${userRows[0].id}, ${app.full_name}, ${app.company_name}, ${app.phone}, ${app.email}, ${app.city || app.state || ''}, ${matchedTerritoryId}, 'Verified', 'Active')
      ON CONFLICT (builder_code) DO UPDATE SET account_status = 'Active'
    `;

    const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
    await sendMail({
      to: app.email,
      subject: 'ULTIMA BUILDERS — Builder Registration Approved',
      html: `
        <div style="font-family: Arial, sans-serif; color: #12372A; max-width: 600px;">
          <h2>Congratulations, ${app.full_name}!</h2>
          <p>Your ULTIMA BUILDERS registration for <strong>${app.company_name}</strong> (Ref: <strong>${app.reference_id}</strong>) has been approved.</p>
          <p><strong>Login Portal:</strong> <a href="${clientUrl}/builder/login">${clientUrl}/builder/login</a></p>
          <p><strong>Email:</strong> ${app.email}</p>
          <p><strong>Temporary Password:</strong> ${tempPassword}</p>
          <p>For security, please change your password immediately by clicking <strong>Forgot Password</strong> on the login page.</p>
        </div>
      `,
    });
  }

  res.json(app);
});

// Projects
router.get('/projects', async (_req, res) => {
  const rows = await sql`
    SELECT p.*, f.partner_name AS franchise_name, b.company_name AS builder_name,
           COALESCE(e.lead_source, 'Company') AS lead_source
    FROM construction_projects p
    LEFT JOIN franchises f ON p.franchise_id = f.id
    LEFT JOIN builders b ON p.builder_id = b.id
    LEFT JOIN LATERAL (
      SELECT lead_source FROM construction_enquiries
      WHERE full_name = p.customer_name AND status = 'Converted'
      ORDER BY created_at DESC LIMIT 1
    ) e ON TRUE
    ORDER BY p.created_at DESC
  `;
  res.json(rows);
});

router.post('/projects', upload.single('image'), async (req, res) => {
  const { project_name, customer_name, location, project_value, built_up_area, floors, property_type, franchise_id, builder_id, status } = req.body;
  const code = genCode('PRJ');
  const imageUrl = req.file?.path || '';
  const rows = await sql`
    INSERT INTO construction_projects (project_code, project_name, customer_name, location, project_value, built_up_area, floors, property_type, franchise_id, builder_id, publication_status, status, image_url)
    VALUES (${code}, ${project_name}, ${customer_name || 'Confidential'}, ${location}, ${Number(project_value) || 0}, ${built_up_area || ''}, ${floors || ''}, ${property_type || 'Residential'}, ${franchise_id || null}, ${builder_id || null}, 'Published', ${status || 'Upcoming'}, ${imageUrl})
    RETURNING *
  `;
  res.status(201).json(rows[0]);
});

router.patch('/projects/:id', upload.single('image'), async (req, res) => {
  const { project_name, customer_name, location, built_up_area, floors, progress_percent, status, publication_status } = req.body;
  const imageUrl = req.file?.path || null;
  const rows = await sql`
    UPDATE construction_projects
    SET project_name = COALESCE(${project_name || null}, project_name),
        customer_name = COALESCE(${customer_name || null}, customer_name),
        location = COALESCE(${location || null}, location),
        built_up_area = COALESCE(${built_up_area ?? null}, built_up_area),
        floors = COALESCE(${floors ?? null}, floors),
        progress_percent = COALESCE(${progress_percent !== undefined ? Number(progress_percent) : null}, progress_percent),
        status = COALESCE(${status || null}, status),
        publication_status = COALESCE(${publication_status || null}, publication_status),
        image_url = COALESCE(${imageUrl}, image_url)
    WHERE id = ${req.params.id}
    RETURNING *
  `;
  res.json(rows[0]);
});

// Quotations, Inspections, Commissions, Payments, Claims, Notifications, Support, Settings
router.get('/quotations', async (_req, res) => {
  const rows = await sql`
    SELECT q.*, p.project_code, p.project_name, p.location
    FROM quotations q
    LEFT JOIN construction_projects p ON q.project_id = p.id
    ORDER BY q.created_at DESC
  `;
  res.json(rows);
});

router.post('/quotations/:id/finalize', async (req, res) => {
  const qRows = await sql`SELECT * FROM quotations WHERE id = ${req.params.id} LIMIT 1`;
  const quote = qRows[0];
  if (!quote) return res.status(404).json({ error: 'Quotation not found' });

  // 1. Approve selected quotation
  await sql`UPDATE quotations SET status = 'Approved' WHERE id = ${quote.id}`;

  // 2. Reject all other quotations for the same project
  if (quote.project_id) {
    await sql`
      UPDATE quotations SET status = 'Rejected'
      WHERE project_id = ${quote.project_id} AND id != ${quote.id}
    `;

    // 3. Assign project to the selected builder and close marketplace listing
    await sql`
      UPDATE construction_projects
      SET builder_id = ${quote.builder_id},
          project_value = ${quote.total_value},
          publication_status = 'Assigned',
          status = 'Assigned'
      WHERE id = ${quote.project_id}
    `;

    // 4. Notify builder
    await sql`
      INSERT INTO notifications (target_role, title, message, category)
      VALUES ('builder', 'Project Assigned', ${`Your quotation ${quote.quotation_code} has been approved and the project has been assigned to you.`}, 'Project Assignment')
    `;
  }

  res.json({ message: 'Quotation finalized, project assigned, and competing quotations rejected.' });
});

router.get('/inspections', async (_req, res) => {
  const rows = await sql`
    SELECT i.*, p.project_code, p.project_name, p.proof_urls
    FROM quality_inspections i
    LEFT JOIN construction_projects p ON i.project_id = p.id
    ORDER BY i.created_at DESC
  `;
  res.json(rows);
});

router.patch('/inspections/:id', async (req, res) => {
  const { status } = req.body;
  const rows = await sql`
    UPDATE quality_inspections SET status = ${status} WHERE id = ${req.params.id} RETURNING *
  `;
  const insp = rows[0];
  if (insp) {
    await sql`
      INSERT INTO notifications (target_role, title, message, category)
      VALUES ('builder', ${`Inspection ${status}`}, ${`Quality inspection ${insp.inspection_code} (${insp.stage}) has been marked ${status}.`}, 'Quality Inspection')
    `;
  }
  res.json(insp);
});

router.get('/commissions', async (_req, res) => {
  const rows = await sql`
    SELECT c.*, f.partner_name AS franchise_name, p.project_name
    FROM commissions c
    LEFT JOIN franchises f ON c.franchise_id = f.id
    LEFT JOIN construction_projects p ON c.project_id = p.id
    ORDER BY c.created_at DESC
  `;
  res.json(rows);
});

router.patch('/commissions/:id', async (req, res) => {
  const { status, amount_paid } = req.body;
  const rows = await sql`
    UPDATE commissions
    SET status = COALESCE(${status}, status),
        amount_paid = COALESCE(${amount_paid}, amount_paid)
    WHERE id = ${req.params.id}
    RETURNING *
  `;
  res.json(rows[0]);
});

router.get('/payments', async (_req, res) => {
  res.json(await sql`SELECT * FROM payments ORDER BY created_at DESC`);
});

router.post('/payments', async (req, res) => {
  const { transaction_type, party_name, amount, payment_method, transaction_reference, project_id, business_source, status } = req.body;
  if (!transaction_type || !party_name || !amount) {
    return res.status(400).json({ error: 'Transaction type, party name, and amount are required' });
  }
  const txnCode = (transaction_reference || '').trim() || genCode('TXN');
  const numAmount = Number(amount);

  const rows = await sql`
    INSERT INTO payments (transaction_code, transaction_type, party_name, amount, payment_method, status)
    VALUES (${txnCode}, ${transaction_type}, ${party_name}, ${numAmount}, ${payment_method || 'Bank Transfer'}, ${status || 'Successful'})
    RETURNING *
  `;

  // Notify Franchise or Builder when payment is recorded for them
  if (transaction_type === 'Franchise Fee' || transaction_type === 'Commission Payout') {
    if (transaction_type === 'Commission Payout') {
      const codeMatch = (party_name || '').match(/\((FR-[A-Z0-9]+)\)/i);
      const frRows = codeMatch
        ? await sql`SELECT id FROM franchises WHERE franchise_code = ${codeMatch[1]} LIMIT 1`
        : await sql`SELECT id FROM franchises WHERE partner_name ILIKE ${`%${party_name}%`} LIMIT 1`;

      if (frRows[0]?.id) {
        let remaining = numAmount;
        const unpaidComms = await sql`
          SELECT id, commission_amount, amount_paid FROM commissions
          WHERE franchise_id = ${frRows[0].id} AND amount_paid < commission_amount
          ORDER BY created_at ASC
        `;
        for (const c of unpaidComms) {
          if (remaining <= 0) break;
          const owed = Number(c.commission_amount) - Number(c.amount_paid || 0);
          const payNow = Math.min(remaining, owed);
          const newPaid = Number(c.amount_paid || 0) + payNow;
          const newStatus = newPaid >= Number(c.commission_amount) ? 'Paid' : 'Partially Paid';
          await sql`
            UPDATE commissions SET amount_paid = ${newPaid}, status = ${newStatus} WHERE id = ${c.id}
          `;
          remaining -= payNow;
        }
      }
    }

    await sql`
      INSERT INTO notifications (target_role, title, message, category)
      VALUES ('franchise', ${`${transaction_type} Recorded`}, ${`₹${numAmount.toLocaleString('en-IN')} (${txnCode}) recorded for ${party_name}.`}, 'Payment')
    `;
  } else if (transaction_type === 'Builder Security Deposit' || transaction_type === 'Deposit Refund') {
    await sql`
      INSERT INTO notifications (target_role, title, message, category)
      VALUES ('builder', ${`${transaction_type} Recorded`}, ${`₹${numAmount.toLocaleString('en-IN')} (${txnCode}) recorded for ${party_name}.`}, 'Payment')
    `;
  }

  // For Construction Payments linked to a project, auto-calculate franchise commission (5% Territory / 7% Independent)
  if (transaction_type === 'Construction Payment' && project_id) {
    const pRows = await sql`SELECT id, project_code, franchise_id FROM construction_projects WHERE id = ${project_id} LIMIT 1`;
    const proj = pRows[0];
    if (proj?.franchise_id) {
      const rate = business_source === 'Independent' ? 7 : 5;
      const commAmount = (numAmount * rate) / 100;
      const commCode = genCode('COM');

      await sql`
        INSERT INTO commissions (commission_code, franchise_id, project_id, business_source, eligible_value, rate_percent, commission_amount, status)
        VALUES (${commCode}, ${proj.franchise_id}, ${proj.id}, ${business_source || 'Territory'}, ${numAmount}, ${rate}, ${commAmount}, 'Pending Verification')
      `;

      await sql`
        INSERT INTO notifications (target_role, title, message, category)
        VALUES ('franchise', 'Commission Calculated', ${`${rate}% commission (₹${commAmount.toLocaleString('en-IN')}) recorded for ${proj.project_code}.`}, 'Commission Approval')
      `;
    }
  }

  res.status(201).json(rows[0]);
});

router.patch('/projects/:id', upload.single('image'), async (req, res) => {
  const { project_name, customer_name, location, built_up_area, floors, progress_percent, status, publication_status } = req.body;
  const imageUrl = req.file?.path || null;
  const rows = await sql`
    UPDATE construction_projects
    SET project_name = COALESCE(${project_name || null}, project_name),
        customer_name = COALESCE(${customer_name || null}, customer_name),
        location = COALESCE(${location || null}, location),
        built_up_area = COALESCE(${built_up_area ?? null}, built_up_area),
        floors = COALESCE(${floors ?? null}, floors),
        progress_percent = COALESCE(${progress_percent !== undefined ? Number(progress_percent) : null}, progress_percent),
        status = COALESCE(${status || null}, status),
        publication_status = COALESCE(${publication_status || null}, publication_status),
        image_url = COALESCE(${imageUrl}, image_url)
    WHERE id = ${req.params.id}
    RETURNING *
  `;
  res.json(rows[0]);
});

router.get('/claims', async (_req, res) => {
  res.json(await sql`SELECT * FROM claims ORDER BY created_at DESC`);
});

router.post('/claims', async (req, res) => {
  const { claim_type, customer_name, project_code, amount, description } = req.body;
  const code = genCode('CLM');
  const rows = await sql`
    INSERT INTO claims (claim_code, claim_type, project_code, customer_name, amount, description, status)
    VALUES (${code}, ${claim_type}, ${project_code || ''}, ${customer_name}, ${Number(amount) || 0}, ${description || ''}, 'Under Review')
    RETURNING *
  `;
  res.status(201).json(rows[0]);
});

router.patch('/projects/:id', upload.single('image'), async (req, res) => {
  const { project_name, customer_name, location, built_up_area, floors, progress_percent, status, publication_status } = req.body;
  const imageUrl = req.file?.path || null;
  const rows = await sql`
    UPDATE construction_projects
    SET project_name = COALESCE(${project_name || null}, project_name),
        customer_name = COALESCE(${customer_name || null}, customer_name),
        location = COALESCE(${location || null}, location),
        built_up_area = COALESCE(${built_up_area ?? null}, built_up_area),
        floors = COALESCE(${floors ?? null}, floors),
        progress_percent = COALESCE(${progress_percent !== undefined ? Number(progress_percent) : null}, progress_percent),
        status = COALESCE(${status || null}, status),
        publication_status = COALESCE(${publication_status || null}, publication_status),
        image_url = COALESCE(${imageUrl}, image_url)
    WHERE id = ${req.params.id}
    RETURNING *
  `;
  res.json(rows[0]);
});

router.patch('/claims/:id', async (req, res) => {
  const { status } = req.body;
  const rows = await sql`UPDATE claims SET status = ${status} WHERE id = ${req.params.id} RETURNING *`;
  res.json(rows[0]);
});

router.get('/notifications', async (_req, res) => {
  res.json(await sql`SELECT * FROM notifications ORDER BY created_at DESC`);
});

router.post('/notifications', async (req, res) => {
  const { target_role, title, message, category } = req.body;
  const rows = await sql`
    INSERT INTO notifications (target_role, title, message, category)
    VALUES (${target_role || 'all'}, ${title}, ${message}, ${category || 'Announcement'})
    RETURNING *
  `;
  res.status(201).json(rows[0]);
});

router.patch('/projects/:id', upload.single('image'), async (req, res) => {
  const { project_name, customer_name, location, built_up_area, floors, progress_percent, status, publication_status } = req.body;
  const imageUrl = req.file?.path || null;
  const rows = await sql`
    UPDATE construction_projects
    SET project_name = COALESCE(${project_name || null}, project_name),
        customer_name = COALESCE(${customer_name || null}, customer_name),
        location = COALESCE(${location || null}, location),
        built_up_area = COALESCE(${built_up_area ?? null}, built_up_area),
        floors = COALESCE(${floors ?? null}, floors),
        progress_percent = COALESCE(${progress_percent !== undefined ? Number(progress_percent) : null}, progress_percent),
        status = COALESCE(${status || null}, status),
        publication_status = COALESCE(${publication_status || null}, publication_status),
        image_url = COALESCE(${imageUrl}, image_url)
    WHERE id = ${req.params.id}
    RETURNING *
  `;
  res.json(rows[0]);
});

router.get('/support', async (_req, res) => {
  res.json(await sql`SELECT * FROM support_tickets ORDER BY created_at DESC`);
});

router.get('/marketing', async (_req, res) => {
  res.json(await sql`SELECT * FROM marketing_materials ORDER BY created_at DESC`);
});

router.post('/marketing', upload.single('file'), async (req, res) => {
  const { title, category, file_type } = req.body;
  if (!title || !category) {
    return res.status(400).json({ error: 'Title and category are required' });
  }
  const fileUrl = req.file?.path || '';
  const rows = await sql`
    INSERT INTO marketing_materials (title, category, file_type, file_url)
    VALUES (${title}, ${category}, ${file_type || 'PDF'}, ${fileUrl})
    RETURNING *
  `;
  res.status(201).json(rows[0]);
});

router.patch('/projects/:id', upload.single('image'), async (req, res) => {
  const { project_name, customer_name, location, built_up_area, floors, progress_percent, status, publication_status } = req.body;
  const imageUrl = req.file?.path || null;
  const rows = await sql`
    UPDATE construction_projects
    SET project_name = COALESCE(${project_name || null}, project_name),
        customer_name = COALESCE(${customer_name || null}, customer_name),
        location = COALESCE(${location || null}, location),
        built_up_area = COALESCE(${built_up_area ?? null}, built_up_area),
        floors = COALESCE(${floors ?? null}, floors),
        progress_percent = COALESCE(${progress_percent !== undefined ? Number(progress_percent) : null}, progress_percent),
        status = COALESCE(${status || null}, status),
        publication_status = COALESCE(${publication_status || null}, publication_status),
        image_url = COALESCE(${imageUrl}, image_url)
    WHERE id = ${req.params.id}
    RETURNING *
  `;
  res.json(rows[0]);
});

router.get('/elevations', async (_req, res) => {
  res.json(await sql`SELECT * FROM elevation_designs ORDER BY created_at DESC`);
});

router.post('/elevations', upload.single('image'), async (req, res) => {
  const { title, category, style, floors, plot_dimensions } = req.body;
  if (!title || !category) {
    return res.status(400).json({ error: 'Title and category are required' });
  }
  const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${crypto.randomBytes(2).toString('hex')}`;
  const imageUrl = req.file?.path || '';
  const rows = await sql`
    INSERT INTO elevation_designs (slug, title, category, style, floors, plot_dimensions, image_url)
    VALUES (${slug}, ${title}, ${category}, ${style || ''}, ${floors || ''}, ${plot_dimensions || ''}, ${imageUrl})
    RETURNING *
  `;
  res.status(201).json(rows[0]);
});

router.patch('/projects/:id', upload.single('image'), async (req, res) => {
  const { project_name, customer_name, location, built_up_area, floors, progress_percent, status, publication_status } = req.body;
  const imageUrl = req.file?.path || null;
  const rows = await sql`
    UPDATE construction_projects
    SET project_name = COALESCE(${project_name || null}, project_name),
        customer_name = COALESCE(${customer_name || null}, customer_name),
        location = COALESCE(${location || null}, location),
        built_up_area = COALESCE(${built_up_area ?? null}, built_up_area),
        floors = COALESCE(${floors ?? null}, floors),
        progress_percent = COALESCE(${progress_percent !== undefined ? Number(progress_percent) : null}, progress_percent),
        status = COALESCE(${status || null}, status),
        publication_status = COALESCE(${publication_status || null}, publication_status),
        image_url = COALESCE(${imageUrl}, image_url)
    WHERE id = ${req.params.id}
    RETURNING *
  `;
  res.json(rows[0]);
});

router.get('/materials', async (_req, res) => {
  res.json(await sql`SELECT * FROM approved_materials ORDER BY created_at DESC`);
});

router.post('/materials', async (req, res) => {
  const { material_name, category, approved_brand, specification, unit } = req.body;
  if (!material_name || !category || !approved_brand) {
    return res.status(400).json({ error: 'Material name, category, and approved brand are required' });
  }
  const rows = await sql`
    INSERT INTO approved_materials (material_name, category, approved_brand, specification, unit)
    VALUES (${material_name}, ${category}, ${approved_brand}, ${specification || ''}, ${unit || ''})
    RETURNING *
  `;
  res.status(201).json(rows[0]);
});

router.patch('/projects/:id', upload.single('image'), async (req, res) => {
  const { project_name, customer_name, location, built_up_area, floors, progress_percent, status, publication_status } = req.body;
  const imageUrl = req.file?.path || null;
  const rows = await sql`
    UPDATE construction_projects
    SET project_name = COALESCE(${project_name || null}, project_name),
        customer_name = COALESCE(${customer_name || null}, customer_name),
        location = COALESCE(${location || null}, location),
        built_up_area = COALESCE(${built_up_area ?? null}, built_up_area),
        floors = COALESCE(${floors ?? null}, floors),
        progress_percent = COALESCE(${progress_percent !== undefined ? Number(progress_percent) : null}, progress_percent),
        status = COALESCE(${status || null}, status),
        publication_status = COALESCE(${publication_status || null}, publication_status),
        image_url = COALESCE(${imageUrl}, image_url)
    WHERE id = ${req.params.id}
    RETURNING *
  `;
  res.json(rows[0]);
});

router.get('/settings', async (_req, res) => {
  res.json(await sql`SELECT * FROM company_settings ORDER BY key ASC`);
});

router.put('/settings', async (req, res) => {
  const entries = Object.entries(req.body || {});
  for (const [key, value] of entries) {
    await sql`
      INSERT INTO company_settings (key, value, updated_at)
      VALUES (${key}, ${String(value)}, NOW())
      ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
    `;
  }
  res.json({ message: 'Settings updated' });
});

export default router;
