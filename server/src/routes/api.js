import { Router } from 'express';
import { z } from 'zod';
import crypto from 'crypto';
import { sql } from '../db/index.js';
import { upload } from '../config/cloudinary.js';

const router = Router();

const generateRef = (prefix) =>
  `${prefix}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

const enquirySchema = z.object({
  propertyType: z.string().min(1),
  location: z.string().min(1),
  plotArea: z.string().optional().default(''),
  builtUpArea: z.string().optional().default(''),
  floors: z.string().optional().default(''),
  package: z.string().optional().default(''),
  style: z.string().optional().default(''),
  notes: z.string().optional().default(''),
  fullName: z.string().min(2),
  mobile: z.string().min(6),
  email: z.string().email(),
  contactMethod: z.string().optional().default('Phone'),
});

const franchiseSchema = z.object({
  fullName: z.string().min(2),
  mobile: z.string().min(6),
  email: z.string().email(),
  occupation: z.string().optional().default(''),
  state: z.string().optional().default(''),
  district: z.string().optional().default(''),
  city: z.string().optional().default(''),
  territory: z.string().optional().default(''),
  officeSpace: z.string().optional().default(''),
  officeAreaType: z.string().optional().default('Commercial'),
  feeAck: z.boolean().refine((v) => v === true, 'Fee acknowledgement is required'),
});

const builderSchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(6),
  email: z.string().email(),
  companyName: z.string().min(2),
  city: z.string().optional().default(''),
  state: z.string().optional().default(''),
  depositAck: z.union([z.boolean(), z.string()]).transform((v) => v === true || v === 'true'),
});

const contactSchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(6),
  email: z.string().email(),
  enquiryType: z.string().min(1),
  message: z.string().min(5),
});

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', dbConfigured: Boolean(sql) });
});

router.get('/territories', async (_req, res) => {
  if (!sql) return res.json([]);
  const rows = await sql`SELECT id, territory_code, state, district, city, area_name, status FROM territories ORDER BY state, district, city`;
  res.json(rows);
});

router.get('/elevations', async (_req, res) => {
  if (!sql) return res.json([]);
  const rows = await sql`SELECT * FROM elevation_designs ORDER BY created_at DESC`;
  res.json(rows);
});

router.get('/projects', async (_req, res) => {
  if (!sql) return res.json([]);
  const rows = await sql`
    SELECT id, project_code, project_name, location, property_type, plot_area, built_up_area, floors, progress_percent, current_stage, status, image_url, description
    FROM construction_projects
    WHERE publication_status = 'Published' OR status IN ('In Progress', 'Completed', 'Assigned')
    ORDER BY created_at DESC
  `;
  res.json(rows);
});

router.get('/projects/:id', async (req, res) => {
  if (!sql) return res.status(404).json({ error: 'Not found' });
  const rows = await sql`
    SELECT p.id, p.project_code, p.project_name, p.location, p.property_type, p.plot_area,
           p.built_up_area, p.floors, p.progress_percent, p.current_stage, p.status,
           p.image_url, p.description, p.proof_urls, p.start_date, p.agreed_completion_date,
           f.partner_name AS franchise_name, f.franchise_code, f.business_name AS franchise_business, f.mobile AS franchise_mobile,
           b.builder_name, b.company_name AS builder_company, b.builder_code, b.experience_years AS builder_experience, b.operating_area AS builder_area,
           q.duration_days
    FROM construction_projects p
    LEFT JOIN franchises f ON p.franchise_id = f.id
    LEFT JOIN builders b ON p.builder_id = b.id
    LEFT JOIN quotations q ON q.project_id = p.id AND q.status = 'Approved'
    WHERE p.id::text = ${req.params.id} OR p.project_code = ${req.params.id}
    LIMIT 1
  `;
  if (!rows[0]) return res.status(404).json({ error: 'Project not found' });
  res.json(rows[0]);
});

router.post('/enquiries', async (req, res) => {
  const parsed = enquirySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid enquiry data', details: parsed.error.flatten() });
  }
  if (!sql) return res.status(503).json({ error: 'Database not configured' });

  const referenceId = generateRef('UB-Q');
  const d = parsed.data;

  await sql`
    INSERT INTO construction_enquiries (
      reference_id, property_type, location, plot_area, built_up_area,
      floors, package_name, architectural_style, notes,
      full_name, mobile, email, contact_method
    ) VALUES (
      ${referenceId}, ${d.propertyType}, ${d.location}, ${d.plotArea}, ${d.builtUpArea},
      ${d.floors}, ${d.package}, ${d.style}, ${d.notes},
      ${d.fullName}, ${d.mobile}, ${d.email}, ${d.contactMethod}
    )
  `;

  await sql`
    INSERT INTO notifications (target_role, title, message, category)
    VALUES ('admin', 'New Customer Enquiry', ${`New construction enquiry ${referenceId} from ${d.fullName} (${d.location}).`}, 'New Lead')
  `;

  return res.status(201).json({ referenceId, message: 'Construction enquiry submitted' });
});

router.post('/franchise-applications', async (req, res) => {
  const parsed = franchiseSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid application data', details: parsed.error.flatten() });
  }
  if (!sql) return res.status(503).json({ error: 'Database not configured' });

  const referenceId = generateRef('UB-FR');
  const d = parsed.data;

  await sql`
    INSERT INTO franchise_applications (
      reference_id, full_name, mobile, email, occupation,
      state, district, city, territory, office_space,
      office_area_type, fee_acknowledged
    ) VALUES (
      ${referenceId}, ${d.fullName}, ${d.mobile}, ${d.email}, ${d.occupation},
      ${d.state}, ${d.district}, ${d.city}, ${d.territory}, ${d.officeSpace},
      ${d.officeAreaType}, ${d.feeAck}
    )
  `;

  return res.status(201).json({ referenceId, message: 'Franchise application submitted' });
});

router.post('/builder-registrations', upload.array('portfolio', 5), async (req, res) => {
  const parsed = builderSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid registration data', details: parsed.error.flatten() });
  }
  if (!sql) return res.status(503).json({ error: 'Database not configured' });

  const referenceId = generateRef('UB-BLD');
  const d = parsed.data;
  const portfolioUrls = (req.files || []).map((f) => f.path);

  await sql`
    INSERT INTO builder_registrations (
      reference_id, full_name, phone, email, company_name,
      city, state, portfolio_urls, deposit_acknowledged
    ) VALUES (
      ${referenceId}, ${d.fullName}, ${d.phone}, ${d.email}, ${d.companyName},
      ${d.city}, ${d.state}, ${JSON.stringify(portfolioUrls)}::jsonb, ${d.depositAck}
    )
  `;

  return res.status(201).json({ referenceId, portfolioUrls, message: 'Builder registration submitted' });
});

router.post('/contact', async (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid contact data', details: parsed.error.flatten() });
  }
  if (!sql) return res.status(503).json({ error: 'Database not configured' });

  const d = parsed.data;
  await sql`
    INSERT INTO contact_messages (full_name, phone, email, enquiry_type, message)
    VALUES (${d.fullName}, ${d.phone}, ${d.email}, ${d.enquiryType}, ${d.message})
  `;

  return res.status(201).json({ message: 'Contact message received' });
});

router.post('/claims', upload.array('images', 5), async (req, res) => {
  const { claim_type, customer_name, mobile, email, project_code, description } = req.body;
  if (!claim_type || !customer_name || !mobile || !description) {
    return res.status(400).json({ error: 'Claim type, name, mobile, and description are required' });
  }
  const files = req.files || [];
  if (files.length < 3 || files.length > 5) {
    return res.status(400).json({ error: 'Please upload between 3 and 5 supporting images' });
  }
  if (!sql) return res.status(503).json({ error: 'Database not configured' });

  const claimCode = generateRef('CLM');
  const imageUrls = files.map((f) => f.path);

  await sql`
    INSERT INTO claims (claim_code, claim_type, project_code, customer_name, mobile, email, image_urls, description, status)
    VALUES (${claimCode}, ${claim_type}, ${project_code || ''}, ${customer_name}, ${mobile}, ${email || ''}, ${JSON.stringify(imageUrls)}::jsonb, ${description}, 'Under Review')
  `;

  await sql`
    INSERT INTO notifications (target_role, title, message, category)
    VALUES ('admin', 'New Claim Request', ${`${claimCode} (${claim_type}) submitted by ${customer_name}.`}, 'Claims')
  `;

  return res.status(201).json({ claimCode, message: 'Claim request submitted successfully' });
});

export default router;
