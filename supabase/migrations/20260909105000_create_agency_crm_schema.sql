/*
# Agency CRM Schema

Creates the full database schema for a web agency platform with CRM functionality.

## Tables

1. **leads** — Public contact form submissions from the marketing site.
   - id (uuid PK)
   - name (text, not null)
   - email (text, not null)
   - phone (text, nullable)
   - company (text, nullable)
   - service_type (text, not null) — which service they're interested in
   - message (text, nullable)
   - status (text, default 'new') — new, contacted, qualified, converted, lost
   - created_at (timestamptz)

2. **clients** — Registered clients managed in the admin CRM.
   - id (uuid PK)
   - name (text, not null)
   - email (text, not null)
   - phone (text, nullable)
   - company (text, nullable)
   - status (text, default 'active') — active, inactive
   - notes (text, nullable)
   - created_at (timestamptz)

3. **projects** — Projects tied to clients.
   - id (uuid PK)
   - client_id (uuid FK → clients, nullable)
   - title (text, not null)
   - description (text, nullable)
   - status (text, default 'planning') — planning, in_progress, review, completed
   - budget (numeric, nullable)
   - deadline (date, nullable)
   - created_at (timestamptz)

4. **deals** — Sales pipeline deals.
   - id (uuid PK)
   - client_id (uuid FK → clients, nullable)
   - title (text, not null)
   - value (numeric, not null default 0)
   - stage (text, default 'lead') — lead, qualified, proposal, negotiation, won, lost
   - created_at (timestamptz)

5. **tasks** — Admin task management.
   - id (uuid PK)
   - title (text, not null)
   - description (text, nullable)
   - status (text, default 'todo') — todo, in_progress, done
   - priority (text, default 'medium') — low, medium, high
   - project_id (uuid FK → projects, nullable)
   - due_date (date, nullable)
   - created_at (timestamptz)

## Security (RLS)

- **leads**: anon can INSERT (public contact form); authenticated can SELECT, UPDATE, DELETE (admin).
- **clients, projects, deals, tasks**: authenticated-only CRUD (admin panel).
- All tables have RLS enabled.
*/

-- Leads table
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  company text,
  service_type text NOT NULL,
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Public can submit leads (contact form)
DROP POLICY IF EXISTS "anon_insert_leads" ON leads;
CREATE POLICY "anon_insert_leads" ON leads FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- Only authenticated (admin) can read leads
DROP POLICY IF EXISTS "auth_select_leads" ON leads;
CREATE POLICY "auth_select_leads" ON leads FOR SELECT
  TO authenticated USING (true);

-- Only authenticated (admin) can update leads
DROP POLICY IF EXISTS "auth_update_leads" ON leads;
CREATE POLICY "auth_update_leads" ON leads FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

-- Only authenticated (admin) can delete leads
DROP POLICY IF EXISTS "auth_delete_leads" ON leads;
CREATE POLICY "auth_delete_leads" ON leads FOR DELETE
  TO authenticated USING (true);

-- Clients table
CREATE TABLE IF NOT EXISTS clients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  company text,
  status text NOT NULL DEFAULT 'active',
  notes text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE clients ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "auth_select_clients" ON clients;
CREATE POLICY "auth_select_clients" ON clients FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_clients" ON clients;
CREATE POLICY "auth_insert_clients" ON clients FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_clients" ON clients;
CREATE POLICY "auth_update_clients" ON clients FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_clients" ON clients;
CREATE POLICY "auth_delete_clients" ON clients FOR DELETE
  TO authenticated USING (true);

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid REFERENCES clients(id) ON DELETE SET NULL,
  title text NOT NULL,
  description text,
  status text NOT NULL DEFAULT 'planning',
  budget numeric(12,2),
  deadline date,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "auth_select_projects" ON projects;
CREATE POLICY "auth_select_projects" ON projects FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_projects" ON projects;
CREATE POLICY "auth_insert_projects" ON projects FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_projects" ON projects;
CREATE POLICY "auth_update_projects" ON projects FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_projects" ON projects;
CREATE POLICY "auth_delete_projects" ON projects FOR DELETE
  TO authenticated USING (true);

-- Deals table
CREATE TABLE IF NOT EXISTS deals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid REFERENCES clients(id) ON DELETE SET NULL,
  title text NOT NULL,
  value numeric(12,2) NOT NULL DEFAULT 0,
  stage text NOT NULL DEFAULT 'lead',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE deals ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "auth_select_deals" ON deals;
CREATE POLICY "auth_select_deals" ON deals FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_deals" ON deals;
CREATE POLICY "auth_insert_deals" ON deals FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_deals" ON deals;
CREATE POLICY "auth_update_deals" ON deals FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_deals" ON deals;
CREATE POLICY "auth_delete_deals" ON deals FOR DELETE
  TO authenticated USING (true);

-- Tasks table
CREATE TABLE IF NOT EXISTS tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  status text NOT NULL DEFAULT 'todo',
  priority text NOT NULL DEFAULT 'medium',
  project_id uuid REFERENCES projects(id) ON DELETE SET NULL,
  due_date date,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "auth_select_tasks" ON tasks;
CREATE POLICY "auth_select_tasks" ON tasks FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_tasks" ON tasks;
CREATE POLICY "auth_insert_tasks" ON tasks FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_tasks" ON tasks;
CREATE POLICY "auth_update_tasks" ON tasks FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_tasks" ON tasks;
CREATE POLICY "auth_delete_tasks" ON tasks FOR DELETE
  TO authenticated USING (true);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_clients_status ON clients(status);
CREATE INDEX IF NOT EXISTS idx_projects_client_id ON projects(client_id);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_deals_stage ON deals(stage);
CREATE INDEX IF NOT EXISTS idx_deals_client_id ON deals(client_id);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_tasks_project_id ON tasks(project_id);
