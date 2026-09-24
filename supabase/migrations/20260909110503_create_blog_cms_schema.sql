/*
# Blog CMS Schema

Creates tables for a blog CMS with categories, posts, and image storage support.

## New Tables

1. **blog_categories**
   - id (uuid PK)
   - name (text, not null, unique)
   - slug (text, not null, unique)
   - created_at (timestamptz)

2. **blog_posts**
   - id (uuid PK)
   - title (text, not null)
   - slug (text, not null, unique) — URL-friendly identifier
   - excerpt (text, nullable) — short summary for blog listing
   - content (text, nullable) — full blog post body (HTML or plain text)
   - cover_image_url (text, nullable) — URL to cover image in Supabase Storage
   - category_id (uuid FK → blog_categories, nullable)
   - status (text, default 'draft') — draft or published
   - author_email (text, nullable) — email of the admin who created the post
   - created_at (timestamptz)
   - updated_at (timestamptz) — auto-updated on modification

## Storage

- Creates a `blog-images` storage bucket (public) for blog cover images.
- Storage policies: anon can read (public images), authenticated can upload/update/delete.

## Security (RLS)

- **blog_categories**: anon can SELECT (public); authenticated can INSERT, UPDATE, DELETE.
- **blog_posts**: anon can SELECT published posts only; authenticated can SELECT all, INSERT, UPDATE, DELETE.
- All tables have RLS enabled.
*/

-- Blog categories table
CREATE TABLE IF NOT EXISTS blog_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  slug text NOT NULL UNIQUE,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE blog_categories ENABLE ROW LEVEL SECURITY;

-- Public can read categories
DROP POLICY IF EXISTS "anon_select_blog_categories" ON blog_categories;
CREATE POLICY "anon_select_blog_categories" ON blog_categories FOR SELECT
  TO anon, authenticated USING (true);

-- Authenticated can insert categories
DROP POLICY IF EXISTS "auth_insert_blog_categories" ON blog_categories;
CREATE POLICY "auth_insert_blog_categories" ON blog_categories FOR INSERT
  TO authenticated WITH CHECK (true);

-- Authenticated can update categories
DROP POLICY IF EXISTS "auth_update_blog_categories" ON blog_categories;
CREATE POLICY "auth_update_blog_categories" ON blog_categories FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

-- Authenticated can delete categories
DROP POLICY IF EXISTS "auth_delete_blog_categories" ON blog_categories;
CREATE POLICY "auth_delete_blog_categories" ON blog_categories FOR DELETE
  TO authenticated USING (true);

-- Blog posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  excerpt text,
  content text,
  cover_image_url text,
  category_id uuid REFERENCES blog_categories(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'draft',
  author_email text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Public can read published posts only
DROP POLICY IF EXISTS "anon_select_published_posts" ON blog_posts;
CREATE POLICY "anon_select_published_posts" ON blog_posts FOR SELECT
  TO anon USING (status = 'published');

-- Authenticated can read all posts
DROP POLICY IF EXISTS "auth_select_blog_posts" ON blog_posts;
CREATE POLICY "auth_select_blog_posts" ON blog_posts FOR SELECT
  TO authenticated USING (true);

-- Authenticated can insert posts
DROP POLICY IF EXISTS "auth_insert_blog_posts" ON blog_posts;
CREATE POLICY "auth_insert_blog_posts" ON blog_posts FOR INSERT
  TO authenticated WITH CHECK (true);

-- Authenticated can update posts
DROP POLICY IF EXISTS "auth_update_blog_posts" ON blog_posts;
CREATE POLICY "auth_update_blog_posts" ON blog_posts FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

-- Authenticated can delete posts
DROP POLICY IF EXISTS "auth_delete_blog_posts" ON blog_posts;
CREATE POLICY "auth_delete_blog_posts" ON blog_posts FOR DELETE
  TO authenticated USING (true);

-- Auto-update updated_at on row modification
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS blog_posts_updated_at ON blog_posts;
CREATE TRIGGER blog_posts_updated_at
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- Indexes
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_status ON blog_posts(status);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category_id ON blog_posts(category_id);
CREATE INDEX IF NOT EXISTS idx_blog_posts_created_at ON blog_posts(created_at DESC);

-- Insert default categories
INSERT INTO blog_categories (name, slug) VALUES
  ('Web Development', 'web-development'),
  ('AI & Machine Learning', 'ai-machine-learning'),
  ('Custom Software', 'custom-software'),
  ('Agency News', 'agency-news'),
  ('Tutorials', 'tutorials')
ON CONFLICT (name) DO NOTHING;

-- Create storage bucket for blog images
INSERT INTO storage.buckets (id, name, public)
VALUES ('blog-images', 'blog-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies: public can read, authenticated can upload/update/delete
DROP POLICY IF EXISTS "anon_read_blog_images" ON storage.objects;
CREATE POLICY "anon_read_blog_images" ON storage.objects FOR SELECT
  TO anon, authenticated USING (bucket_id = 'blog-images');

DROP POLICY IF EXISTS "auth_insert_blog_images" ON storage.objects;
CREATE POLICY "auth_insert_blog_images" ON storage.objects FOR INSERT
  TO authenticated WITH CHECK (bucket_id = 'blog-images');

DROP POLICY IF EXISTS "auth_update_blog_images" ON storage.objects;
CREATE POLICY "auth_update_blog_images" ON storage.objects FOR UPDATE
  TO authenticated USING (bucket_id = 'blog-images') WITH CHECK (bucket_id = 'blog-images');

DROP POLICY IF EXISTS "auth_delete_blog_images" ON storage.objects;
CREATE POLICY "auth_delete_blog_images" ON storage.objects FOR DELETE
  TO authenticated USING (bucket_id = 'blog-images');
