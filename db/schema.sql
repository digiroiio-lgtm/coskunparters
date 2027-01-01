-- Idempotent: safe to run on every deployment.
CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL, role TEXT NOT NULL CHECK (role IN ('admin','manager','compliance','viewer')), password_hash TEXT NOT NULL, active BOOLEAN NOT NULL DEFAULT TRUE, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, user_id INT NOT NULL REFERENCES users ON DELETE CASCADE, expires_at TIMESTAMPTZ NOT NULL);
CREATE TABLE IF NOT EXISTS rate_events (bucket TEXT NOT NULL, at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS rate_events_i ON rate_events (bucket, at);
CREATE TABLE IF NOT EXISTS counters (name TEXT PRIMARY KEY, value INT NOT NULL);

CREATE TABLE IF NOT EXISTS suppliers (
  id SERIAL PRIMARY KEY, legal_name TEXT NOT NULL, trading_name TEXT, country TEXT, region TEXT, city TEXT, website TEXT, product_portfolio TEXT, production_capacity TEXT, export_capacity TEXT, certifications TEXT, moq TEXT, private_label BOOLEAN, available_markets TEXT, commercial_contact TEXT,
  status TEXT NOT NULL DEFAULT 'Potential' CHECK (status IN ('Potential','Contacted','Under Review','Verified','Authorized','Active','Suspended')),
  verification_status TEXT NOT NULL DEFAULT 'Pending' CHECK (verification_status IN ('Pending','Under Review','Approved','Restricted','Rejected')),
  compliance_status TEXT NOT NULL DEFAULT 'Pending' CHECK (compliance_status IN ('Pending','Under Review','Approved','Restricted','Rejected')),
  authorization_date DATE, authorization_ref TEXT, internal_notes TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE UNIQUE INDEX IF NOT EXISTS suppliers_name ON suppliers (lower(legal_name));

CREATE TABLE IF NOT EXISTS products (
  key TEXT PRIMARY KEY, name TEXT NOT NULL, categories TEXT[] NOT NULL, hs TEXT, status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','sourcing','verified','archived')), featured BOOLEAN NOT NULL DEFAULT FALSE, locked BOOLEAN NOT NULL DEFAULT FALSE, restricted BOOLEAN NOT NULL DEFAULT FALSE,
  builtin BOOLEAN NOT NULL DEFAULT FALSE, supplier_id INT REFERENCES suppliers, facts JSONB NOT NULL DEFAULT '{}', content JSONB, updated_at TIMESTAMPTZ NOT NULL DEFAULT now());

CREATE TABLE IF NOT EXISTS rfqs (
  id SERIAL PRIMARY KEY, number TEXT UNIQUE NOT NULL, request_id UUID UNIQUE, full_name TEXT NOT NULL, company TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL, country TEXT NOT NULL, destination_country TEXT NOT NULL, destination_port TEXT, transport TEXT, incoterm TEXT, delivery_date DATE, packaging TEXT, notes TEXT, sample BOOLEAN NOT NULL DEFAULT FALSE, consent_at TIMESTAMPTZ NOT NULL, lang TEXT NOT NULL, source JSONB NOT NULL DEFAULT '{}', page TEXT, mail_buyer TEXT NOT NULL DEFAULT 'pending', mail_team TEXT NOT NULL DEFAULT 'pending', created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS rfq_items (id SERIAL PRIMARY KEY, rfq_id INT NOT NULL REFERENCES rfqs ON DELETE CASCADE, product_key TEXT, name TEXT NOT NULL, quantity NUMERIC(18,3), unit TEXT NOT NULL, requirements TEXT);

CREATE TABLE IF NOT EXISTS opportunities (
  id SERIAL PRIMARY KEY, title TEXT NOT NULL, stage INT NOT NULL DEFAULT 1 CHECK (stage BETWEEN 1 AND 16), rfq_id INT REFERENCES rfqs ON DELETE SET NULL, buyer TEXT NOT NULL, supplier_id INT REFERENCES suppliers, product TEXT, destination TEXT, quantity NUMERIC(18,3), unit TEXT, currency TEXT NOT NULL DEFAULT 'USD' CHECK (currency IN ('USD','EUR','GBP','TRY','RUB','AED','CNY')), unit_price NUMERIC(18,4),
  commission_type TEXT CHECK (commission_type IN ('percentage','fixed','per_mt','per_cbm','retainer','mixed')), commission_rate NUMERIC(18,4), commission_fixed NUMERIC(18,2), retainer_months INT, actual_revenue NUMERIC(18,2), trade_costs NUMERIC(18,2), manager_id INT REFERENCES users ON DELETE SET NULL, next_action TEXT, follow_up DATE, notes TEXT, lost_reason TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS compliance_checks (opportunity_id INT NOT NULL REFERENCES opportunities ON DELETE CASCADE, check_key TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending','Under Review','Approved','Restricted','Rejected')), note TEXT, evidence TEXT, checked_by INT REFERENCES users ON DELETE SET NULL, checked_at TIMESTAMPTZ, PRIMARY KEY (opportunity_id, check_key));

CREATE TABLE IF NOT EXISTS supplier_applications (id SERIAL PRIMARY KEY, number TEXT UNIQUE NOT NULL, request_id UUID UNIQUE, company TEXT NOT NULL, country TEXT NOT NULL, city TEXT, website TEXT, products TEXT NOT NULL, capacity TEXT, certifications TEXT, export_markets TEXT, target_markets TEXT, private_label BOOLEAN NOT NULL DEFAULT FALSE, full_name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL, consent_at TIMESTAMPTZ NOT NULL, lang TEXT NOT NULL, source JSONB NOT NULL DEFAULT '{}', supplier_id INT REFERENCES suppliers, mail_buyer TEXT NOT NULL DEFAULT 'pending', mail_team TEXT NOT NULL DEFAULT 'pending', created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS files (id SERIAL PRIMARY KEY, owner_type TEXT NOT NULL CHECK (owner_type IN ('rfq','opportunity','supplier')), owner_id INT NOT NULL, name TEXT NOT NULL, mime TEXT NOT NULL, size INT NOT NULL, data BYTEA NOT NULL, uploaded_by INT REFERENCES users ON DELETE SET NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS fx_rates (currency TEXT NOT NULL, usd_per_unit NUMERIC(18,8) NOT NULL CHECK (usd_per_unit > 0), source TEXT NOT NULL, rate_date DATE NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), PRIMARY KEY (currency, rate_date));
CREATE TABLE IF NOT EXISTS audit_log (id BIGSERIAL PRIMARY KEY, at TIMESTAMPTZ NOT NULL DEFAULT now(), user_id INT, actor TEXT NOT NULL, action TEXT NOT NULL, entity TEXT NOT NULL, entity_id TEXT, changes JSONB);
CREATE INDEX IF NOT EXISTS audit_entity ON audit_log (entity, entity_id);

-- Origin and payment transparency
ALTER TABLE opportunities ADD COLUMN IF NOT EXISTS production_country TEXT;
ALTER TABLE opportunities ADD COLUMN IF NOT EXISTS declared_origin TEXT;
ALTER TABLE opportunities ADD COLUMN IF NOT EXISTS transit_countries TEXT;
ALTER TABLE opportunities ADD COLUMN IF NOT EXISTS payer TEXT;

-- Short eligibility form on corporate pages
CREATE TABLE IF NOT EXISTS leads (id SERIAL PRIMARY KEY, number TEXT UNIQUE NOT NULL, request_id UUID UNIQUE, full_name TEXT NOT NULL, contact TEXT NOT NULL, product TEXT NOT NULL, goal TEXT, stage TEXT, timing TEXT, lang TEXT NOT NULL, page TEXT, source JSONB NOT NULL DEFAULT '{}', consent_at TIMESTAMPTZ NOT NULL, mail_team TEXT NOT NULL DEFAULT 'pending', opportunity_id INT REFERENCES opportunities ON DELETE SET NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());

-- Raw-material origin check, added for records opened before it existed
INSERT INTO compliance_checks (opportunity_id, check_key) SELECT id, 'raw_material_origin' FROM opportunities ON CONFLICT DO NOTHING;
