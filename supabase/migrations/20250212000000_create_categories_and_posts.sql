-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Posts table
CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  excerpt TEXT,
  content TEXT,
  featured_image TEXT,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_posts_category_id ON posts(category_id);
CREATE INDEX IF NOT EXISTS idx_posts_is_published ON posts(is_published);
CREATE INDEX IF NOT EXISTS idx_posts_created_at ON posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);
CREATE INDEX IF NOT EXISTS idx_posts_slug ON posts(slug);

-- Enable RLS (Row Level Security) - adjust policies per your auth rules
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Example: allow public read for published posts and categories
CREATE POLICY "Allow public read for categories"
  ON categories FOR SELECT
  USING (true);

CREATE POLICY "Allow public read for published posts"
  ON posts FOR SELECT
  USING (is_published = true);

-- Allow authenticated users to manage (adjust to your auth.uid() or role)
CREATE POLICY "Allow authenticated full access to categories"
  ON categories FOR ALL
  USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated full access to posts"
  ON posts FOR ALL
  USING (auth.role() = 'authenticated');
