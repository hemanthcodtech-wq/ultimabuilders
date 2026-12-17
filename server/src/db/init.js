import bcrypt from 'bcryptjs';
import { sql } from './index.js';

async function initDb() {
  if (!sql) {
    console.error('DATABASE_URL is missing in .env');
    process.exit(1);
  }

  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role VARCHAR(30) NOT NULL CHECK (role IN ('admin', 'franchise', 'builder')),
      status VARCHAR(30) DEFAULT 'active',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS status VARCHAR(30) DEFAULT 'active';`;
  await sql`ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;`;
  await sql`ALTER TABLE users ADD CONSTRAINT users_role_check CHECK (role IN ('admin', 'franchise', 'builder'));`;

  await sql`
    CREATE TABLE IF NOT EXISTS password_otps (
      id SERIAL PRIMARY KEY,
      email VARCHAR(150) NOT NULL,
      otp VARCHAR(10) NOT NULL,
      expires_at TIMESTAMPTZ NOT NULL,
      used BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS construction_enquiries (
      id SERIAL PRIMARY KEY,
      reference_id VARCHAR(32) UNIQUE NOT NULL,
      property_type VARCHAR(100) NOT NULL,
      location VARCHAR(255) NOT NULL,
      plot_area VARCHAR(100),
      built_up_area VARCHAR(100),
      floors VARCHAR(50),
      package_name VARCHAR(100),
      architectural_style VARCHAR(100),
      notes TEXT,
      full_name VARCHAR(150) NOT NULL,
      mobile VARCHAR(30) NOT NULL,
      email VARCHAR(150) NOT NULL,
      contact_method VARCHAR(50),
      lead_source VARCHAR(50) DEFAULT 'Company',
      status VARCHAR(50) DEFAULT 'New',
      assigned_franchise_id INTEGER,
      territory_id INTEGER,
      estimated_budget NUMERIC(14,2) DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`ALTER TABLE construction_enquiries ADD COLUMN IF NOT EXISTS lead_source VARCHAR(50) DEFAULT 'Company';`;
  await sql`ALTER TABLE construction_enquiries ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'New';`;
  await sql`ALTER TABLE construction_enquiries ADD COLUMN IF NOT EXISTS assigned_franchise_id INTEGER;`;
  await sql`ALTER TABLE construction_enquiries ADD COLUMN IF NOT EXISTS territory_id INTEGER;`;
  await sql`ALTER TABLE construction_enquiries ADD COLUMN IF NOT EXISTS estimated_budget NUMERIC(14,2) DEFAULT 0;`;

  await sql`
    CREATE TABLE IF NOT EXISTS franchise_applications (
      id SERIAL PRIMARY KEY,
      reference_id VARCHAR(32) UNIQUE NOT NULL,
      full_name VARCHAR(150) NOT NULL,
      mobile VARCHAR(30) NOT NULL,
      email VARCHAR(150) NOT NULL,
      occupation VARCHAR(150),
      state VARCHAR(100),
      district VARCHAR(100),
      city VARCHAR(100),
      territory VARCHAR(150),
      office_space VARCHAR(100),
      office_area_type VARCHAR(50),
      fee_acknowledged BOOLEAN NOT NULL DEFAULT FALSE,
      status VARCHAR(50) DEFAULT 'pending_review',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS builder_registrations (
      id SERIAL PRIMARY KEY,
      reference_id VARCHAR(32) UNIQUE NOT NULL,
      full_name VARCHAR(150) NOT NULL,
      phone VARCHAR(30) NOT NULL,
      email VARCHAR(150) NOT NULL,
      company_name VARCHAR(200) NOT NULL,
      city VARCHAR(100),
      state VARCHAR(100),
      portfolio_urls JSONB DEFAULT '[]'::jsonb,
      deposit_acknowledged BOOLEAN NOT NULL DEFAULT FALSE,
      status VARCHAR(50) DEFAULT 'pending_verification',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(150) NOT NULL,
      phone VARCHAR(30) NOT NULL,
      email VARCHAR(150) NOT NULL,
      enquiry_type VARCHAR(100) NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS territories (
      id SERIAL PRIMARY KEY,
      territory_code VARCHAR(32) UNIQUE NOT NULL,
      state VARCHAR(100) NOT NULL,
      district VARCHAR(100) NOT NULL,
      city VARCHAR(100) NOT NULL,
      area_name VARCHAR(150) NOT NULL,
      pincodes TEXT,
      status VARCHAR(30) DEFAULT 'Available',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS franchises (
      id SERIAL PRIMARY KEY,
      franchise_code VARCHAR(32) UNIQUE NOT NULL,
      user_id INTEGER REFERENCES users(id),
      partner_name VARCHAR(150) NOT NULL,
      business_name VARCHAR(200),
      mobile VARCHAR(30) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      territory_id INTEGER REFERENCES territories(id),
      office_space VARCHAR(100),
      fee_status VARCHAR(50) DEFAULT 'Verified',
      account_status VARCHAR(30) DEFAULT 'Active',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS builders (
      id SERIAL PRIMARY KEY,
      builder_code VARCHAR(32) UNIQUE NOT NULL,
      builder_name VARCHAR(150) NOT NULL,
      company_name VARCHAR(200) NOT NULL,
      mobile VARCHAR(30) NOT NULL,
      email VARCHAR(150) NOT NULL,
      experience_years INTEGER DEFAULT 0,
      operating_area VARCHAR(150),
      territory_id INTEGER REFERENCES territories(id),
      deposit_status VARCHAR(50) DEFAULT 'Held',
      account_status VARCHAR(30) DEFAULT 'Active',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS construction_projects (
      id SERIAL PRIMARY KEY,
      project_code VARCHAR(32) UNIQUE NOT NULL,
      project_name VARCHAR(200) NOT NULL,
      customer_name VARCHAR(150) NOT NULL,
      franchise_id INTEGER REFERENCES franchises(id),
      builder_id INTEGER REFERENCES builders(id),
      location VARCHAR(255) NOT NULL,
      project_value NUMERIC(14,2) DEFAULT 0,
      progress_percent INTEGER DEFAULT 0,
      current_stage VARCHAR(100) DEFAULT 'Planning and Design',
      status VARCHAR(50) DEFAULT 'Upcoming',
      start_date DATE,
      agreed_completion_date DATE,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS quotations (
      id SERIAL PRIMARY KEY,
      quotation_code VARCHAR(32) UNIQUE NOT NULL,
      project_id INTEGER REFERENCES construction_projects(id),
      customer_name VARCHAR(150) NOT NULL,
      builder_name VARCHAR(200) NOT NULL,
      area_sqft NUMERIC(10,2) DEFAULT 0,
      rate_per_sqft NUMERIC(10,2) DEFAULT 0,
      total_value NUMERIC(14,2) DEFAULT 0,
      status VARCHAR(50) DEFAULT 'Pending Review',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS quality_inspections (
      id SERIAL PRIMARY KEY,
      inspection_code VARCHAR(32) UNIQUE NOT NULL,
      project_id INTEGER REFERENCES construction_projects(id),
      stage VARCHAR(100) NOT NULL,
      inspector_name VARCHAR(150) NOT NULL,
      inspection_date DATE DEFAULT CURRENT_DATE,
      status VARCHAR(50) DEFAULT 'Scheduled',
      remarks TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS commissions (
      id SERIAL PRIMARY KEY,
      commission_code VARCHAR(32) UNIQUE NOT NULL,
      franchise_id INTEGER REFERENCES franchises(id),
      project_id INTEGER REFERENCES construction_projects(id),
      business_source VARCHAR(50) NOT NULL,
      eligible_value NUMERIC(14,2) NOT NULL,
      rate_percent NUMERIC(5,2) NOT NULL,
      commission_amount NUMERIC(14,2) NOT NULL,
      amount_paid NUMERIC(14,2) DEFAULT 0,
      status VARCHAR(50) DEFAULT 'Pending Verification',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS payments (
      id SERIAL PRIMARY KEY,
      transaction_code VARCHAR(32) UNIQUE NOT NULL,
      transaction_type VARCHAR(100) NOT NULL,
      party_name VARCHAR(150) NOT NULL,
      amount NUMERIC(14,2) NOT NULL,
      payment_method VARCHAR(50) DEFAULT 'Bank Transfer',
      status VARCHAR(50) DEFAULT 'Successful',
      payment_date DATE DEFAULT CURRENT_DATE,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS claims (
      id SERIAL PRIMARY KEY,
      claim_code VARCHAR(32) UNIQUE NOT NULL,
      claim_type VARCHAR(50) NOT NULL,
      project_id INTEGER REFERENCES construction_projects(id),
      customer_name VARCHAR(150) NOT NULL,
      amount NUMERIC(14,2) DEFAULT 0,
      status VARCHAR(50) DEFAULT 'Under Review',
      description TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS notifications (
      id SERIAL PRIMARY KEY,
      target_role VARCHAR(30) DEFAULT 'all',
      title VARCHAR(200) NOT NULL,
      message TEXT NOT NULL,
      category VARCHAR(100) DEFAULT 'Announcement',
      is_read BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS marketing_materials (
      id SERIAL PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      category VARCHAR(100) NOT NULL,
      file_type VARCHAR(30) DEFAULT 'PDF',
      file_url TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS support_tickets (
      id SERIAL PRIMARY KEY,
      ticket_code VARCHAR(32) UNIQUE NOT NULL,
      franchise_id INTEGER REFERENCES franchises(id),
      subject VARCHAR(200) NOT NULL,
      category VARCHAR(100) NOT NULL,
      priority VARCHAR(30) DEFAULT 'Normal',
      status VARCHAR(50) DEFAULT 'Open',
      description TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS company_settings (
      key VARCHAR(100) PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  // Seed Admin & Sample Franchise Partner
  const adminHash = await bcrypt.hash('Admin@12345', 10);
  await sql`
    INSERT INTO users (name, email, password_hash, role, status)
    VALUES ('ULTIMA Admin', 'admin@ultimabuilders.com', ${adminHash}, 'admin', 'active')
    ON CONFLICT (email) DO NOTHING;
  `;

  const franchiseHash = await bcrypt.hash('Franchise@12345', 10);
  const fUser = await sql`
    INSERT INTO users (name, email, password_hash, role, status)
    VALUES ('ULTIMA Franchise Partner', 'franchise@ultimabuilders.com', ${franchiseHash}, 'franchise', 'active')
    ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name
    RETURNING id;
  `;

  const territory = await sql`
    INSERT INTO territories (territory_code, state, district, city, area_name, pincodes, status)
    VALUES ('TER-001', 'Telangana', 'Hyderabad', 'Hyderabad', 'Jubilee Hills & Banjara Hills', '500033, 500034', 'Active')
    ON CONFLICT (territory_code) DO UPDATE SET status = 'Active'
    RETURNING id;
  `;

  const seedTerritories = [
    ['TER-002', 'Telangana', 'Rangareddy', 'Hyderabad', 'Gachibowli & Madhapur', '500032, 500081', 'Available'],
    ['TER-003', 'Telangana', 'Medchal-Malkajgiri', 'Secunderabad', 'Kompally & Sainikpuri', '500014, 500094', 'Available'],
    ['TER-004', 'Andhra Pradesh', 'Visakhapatnam', 'Visakhapatnam', 'MVP Colony & Madhurawada', '530017, 530048', 'Available'],
    ['TER-005', 'Andhra Pradesh', 'NTR', 'Vijayawada', 'Benz Circle & Patamata', '520010, 520007', 'Available'],
    ['TER-006', 'Karnataka', 'Bengaluru Urban', 'Bengaluru', 'Whitefield & Indiranagar', '560066, 560038', 'Available'],
    ['TER-007', 'Karnataka', 'Mysuru', 'Mysuru', 'Vijayanagar & Gokulam', '570017, 570002', 'Available'],
    ['TER-008', 'Tamil Nadu', 'Chennai', 'Chennai', 'Adyar & Anna Nagar', '600020, 600040', 'Available'],
    ['TER-009', 'Maharashtra', 'Pune', 'Pune', 'Baner & Koregaon Park', '411045, 411001', 'Available'],
    ['TER-010', 'Maharashtra', 'Mumbai Suburban', 'Mumbai', 'Bandra & Andheri West', '400050, 400053', 'Available'],
  ];
  for (const [code, state, district, city, area, pincodes, status] of seedTerritories) {
    await sql`
      INSERT INTO territories (territory_code, state, district, city, area_name, pincodes, status)
      VALUES (${code}, ${state}, ${district}, ${city}, ${area}, ${pincodes}, ${status})
      ON CONFLICT (territory_code) DO NOTHING;
    `;
  }

  if (fUser[0]?.id && territory[0]?.id) {
    await sql`
      INSERT INTO franchises (franchise_code, user_id, partner_name, business_name, mobile, email, territory_id, office_space, fee_status, account_status)
      VALUES ('FR-001', ${fUser[0].id}, 'ULTIMA Franchise Partner', 'Ultima Hyderabad Associates', '+91 98765 43210', 'franchise@ultimabuilders.com', ${territory[0].id}, '1,200 Sq. Ft.', 'Verified', 'Active')
      ON CONFLICT (email) DO NOTHING;
    `;
  }

  await sql`ALTER TABLE builders ADD COLUMN IF NOT EXISTS user_id INTEGER REFERENCES users(id);`;
  await sql`ALTER TABLE construction_projects ADD COLUMN IF NOT EXISTS publication_status VARCHAR(50) DEFAULT 'Draft';`;
  await sql`ALTER TABLE construction_projects ADD COLUMN IF NOT EXISTS quotation_deadline DATE;`;
  await sql`ALTER TABLE construction_projects ADD COLUMN IF NOT EXISTS built_up_area VARCHAR(100);`;
  await sql`ALTER TABLE construction_projects ADD COLUMN IF NOT EXISTS plot_area VARCHAR(100);`;
  await sql`ALTER TABLE construction_projects ADD COLUMN IF NOT EXISTS floors VARCHAR(50);`;
  await sql`ALTER TABLE construction_projects ADD COLUMN IF NOT EXISTS property_type VARCHAR(100) DEFAULT 'Residential';`;
  await sql`ALTER TABLE construction_projects ADD COLUMN IF NOT EXISTS image_url TEXT;`;
  await sql`ALTER TABLE construction_projects ADD COLUMN IF NOT EXISTS description TEXT;`;
  await sql`ALTER TABLE construction_projects ADD COLUMN IF NOT EXISTS proof_urls JSONB DEFAULT '[]'::jsonb;`;
  await sql`ALTER TABLE quotations ADD COLUMN IF NOT EXISTS builder_id INTEGER REFERENCES builders(id);`;
  await sql`ALTER TABLE quotations ADD COLUMN IF NOT EXISTS duration_days INTEGER DEFAULT 180;`;
  await sql`ALTER TABLE quotations ADD COLUMN IF NOT EXISTS remarks TEXT;`;
  await sql`ALTER TABLE quotations ADD COLUMN IF NOT EXISTS document_url TEXT;`;

  await sql`ALTER TABLE claims ADD COLUMN IF NOT EXISTS project_code VARCHAR(50);`;
  await sql`ALTER TABLE claims ADD COLUMN IF NOT EXISTS mobile VARCHAR(30);`;
  await sql`ALTER TABLE claims ADD COLUMN IF NOT EXISTS email VARCHAR(150);`;
  await sql`ALTER TABLE claims ADD COLUMN IF NOT EXISTS image_urls JSONB DEFAULT '[]'::jsonb;`;

  await sql`
    CREATE TABLE IF NOT EXISTS approved_materials (
      id SERIAL PRIMARY KEY,
      material_name VARCHAR(150) NOT NULL,
      category VARCHAR(100) NOT NULL,
      approved_brand VARCHAR(150) NOT NULL,
      specification TEXT,
      unit VARCHAR(50),
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS elevation_designs (
      id SERIAL PRIMARY KEY,
      slug VARCHAR(150) UNIQUE NOT NULL,
      title VARCHAR(200) NOT NULL,
      category VARCHAR(100) NOT NULL,
      style VARCHAR(100),
      floors VARCHAR(50),
      plot_dimensions VARCHAR(100),
      image_url TEXT,
      is_concept BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  // Seed default approved materials
  const matCount = await sql`SELECT COUNT(*)::int AS count FROM approved_materials`;
  if (matCount[0]?.count === 0) {
    const seedMaterials = [
      ['OPC 53 / PPC Cement', 'Cement', 'UltraTech / ACC / Dalmia', 'IS 12269 / IS 1489 approved structural grade', 'Bag (50 kg)'],
      ['Fe-500D / Fe-550D TMT Steel', 'Steel', 'Tata Tiscon / JSW Neosteel / SAIL', 'Earthquake-resistant IS 1786 TMT bars', 'Metric Ton'],
      ['River Sand / M-Sand', 'Sand', 'Approved Quarry / Double-Washed M-Sand', 'Silt-free IS 383 Zone-II graded sand', 'Cubic Ft'],
      ['AAC Blocks / Red Clay Bricks', 'Bricks / Blocks', 'Ultratech Xtralite / Class-A Kiln Bricks', 'Uniform compressive strength & thermal insulation', 'Nos'],
      ['FR-LSH Copper Wiring & Switchgear', 'Electrical', 'Finolex / Polycab / Schneider', 'IS 694 flame-retardant concealed copper wiring', 'Coil / Unit'],
      ['CPVC & UPVC Plumbing Systems', 'Plumbing', 'Astral / Ashirvad / Supreme', 'Pressure-tested concealed hot & cold water lines', 'Length'],
      ['Vitrified & Natural Stone Flooring', 'Flooring', 'Kajaria / Somany / Italian Marble', 'Double-charged vitrified & anti-skid bath tiles', 'Sq. Ft.'],
      ['Interior & Exterior Emulsions', 'Painting', 'Asian Paints / Berger', 'Putty + Primer + Weather-shield exterior finish', 'Litre'],
    ];
    for (const [name, cat, brand, spec, unit] of seedMaterials) {
      await sql`
        INSERT INTO approved_materials (material_name, category, approved_brand, specification, unit)
        VALUES (${name}, ${cat}, ${brand}, ${spec}, ${unit})
      `;
    }
  }

  // Seed default elevation designs
  const elevCount = await sql`SELECT COUNT(*)::int AS count FROM elevation_designs`;
  if (elevCount[0]?.count === 0) {
    const seedElevations = [
      ['aurum-courtyard-villa', 'Aurum Courtyard Villa', 'Villa Elevations', 'Contemporary Indian', 'G + 1', '40 × 60 ft', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'],
      ['veranda-stone-residence', 'Veranda Stone Residence', 'Modern Elevations', 'Modern Minimalist', 'G + 2', '30 × 50 ft', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'],
      ['emerald-cantilever-duplex', 'Emerald Cantilever Duplex', 'Duplex Elevations', 'Contemporary', 'G + 1', '30 × 40 ft', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'],
      ['ivory-pavilion-home', 'Ivory Pavilion Home', 'Luxury Elevations', 'Architectural Luxury', 'G + 2', '50 × 80 ft', 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80'],
      ['timber-louvre-facade', 'Timber Louvre Facade', 'Minimalist Elevations', 'Minimalist', 'G + 1', '30 × 40 ft', 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80'],
      ['heritage-column-manor', 'Heritage Column Manor', 'Traditional Elevations', 'Neo-Traditional', 'G + 1', '40 × 60 ft', 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80'],
    ];
    for (const [slug, title, cat, style, floors, dims, img] of seedElevations) {
      await sql`
        INSERT INTO elevation_designs (slug, title, category, style, floors, plot_dimensions, image_url)
        VALUES (${slug}, ${title}, ${cat}, ${style}, ${floors}, ${dims}, ${img})
        ON CONFLICT (slug) DO NOTHING
      `;
    }
  }

  // Seed default company settings
  const defaults = [
    ['franchise_fee', '200000'],
    ['min_office_sqft', '1000'],
    ['territory_commission_pct', '5'],
    ['independent_commission_pct', '7'],
    ['builder_security_deposit', '100000'],
    ['structural_warranty_years', '10'],
    ['monthly_delay_compensation', '20000'],
  ];
  for (const [k, v] of defaults) {
    await sql`
      INSERT INTO company_settings (key, value)
      VALUES (${k}, ${v})
      ON CONFLICT (key) DO NOTHING;
    `;
  }

  // Seed sample Builder Partner
  const builderHash = await bcrypt.hash('Builder@12345', 10);
  const bUser = await sql`
    INSERT INTO users (name, email, password_hash, role, status)
    VALUES ('ULTIMA Builder Partner', 'builder@ultimabuilders.com', ${builderHash}, 'builder', 'active')
    ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name
    RETURNING id;
  `;
  if (bUser[0]?.id && territory[0]?.id) {
    await sql`
      INSERT INTO builders (builder_code, user_id, builder_name, company_name, mobile, email, experience_years, operating_area, territory_id, deposit_status, account_status)
      VALUES ('BLD-001', ${bUser[0].id}, 'ULTIMA Builder Partner', 'Apex Structural Works', '+91 98765 11223', 'builder@ultimabuilders.com', 12, 'Hyderabad', ${territory[0].id}, 'Verified', 'Active')
      ON CONFLICT (builder_code) DO UPDATE SET user_id = EXCLUDED.user_id, account_status = 'Active';
    `;
  }

  // Seed sample Published Project for Builder Marketplace
  await sql`
    INSERT INTO construction_projects (project_code, project_name, customer_name, location, project_value, property_type, plot_area, built_up_area, floors, publication_status, status, image_url, description)
    VALUES (
      'PRJ-101',
      'Jubilee Hills Contemporary Villa',
      'Confidential Client',
      'Jubilee Hills, Hyderabad',
      8500000,
      'Luxury Villa',
      '3600 Sq. Ft.',
      '4200 Sq. Ft.',
      'G + 2',
      'Published',
      'Upcoming',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'Contemporary G+2 villa with natural stone cladding, double-height living area, and landscaped courtyard.'
    )
    ON CONFLICT (project_code) DO NOTHING;
  `;

  console.log('Neon DB enterprise tables initialized and seeded successfully.');
  process.exit(0);
}

initDb().catch((err) => {
  console.error('Failed to initialize Neon DB:', err);
  process.exit(1);
});
