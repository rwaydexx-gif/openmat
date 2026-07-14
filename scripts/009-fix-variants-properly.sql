-- First, ensure the product_variants table exists with proper structure
CREATE TABLE IF NOT EXISTS product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  in_stock BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  is_popular BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Delete ALL existing Semaglutide and Tirzepatide products completely
DELETE FROM product_variants WHERE product_id IN (
  SELECT id FROM products WHERE LOWER(name) LIKE '%semaglutide%' OR LOWER(name) LIKE '%tirzepatide%'
);
DELETE FROM products WHERE LOWER(name) LIKE '%semaglutide%' OR LOWER(name) LIKE '%tirzepatide%';

-- Create ONLY the parent Semaglutide product
INSERT INTO products (name, slug, description, price, image_url, category, in_stock, featured)
VALUES (
  'Semaglutide',
  'semaglutide',
  'GLP-1 receptor agonist proven for significant weight loss. Reduces appetite and improves metabolic health. Doctor-prescribed with verified purity.',
  249.00,
  '/images/hbsemaglutide.png',
  'Weight Loss',
  true,
  true
);

-- Create ONLY the parent Tirzepatide product
INSERT INTO products (name, slug, description, price, image_url, category, in_stock, featured)
VALUES (
  'Tirzepatide',
  'tirzepatide',
  'Dual GIP/GLP-1 receptor agonist for superior weight loss results. More effective than single-action peptides. Doctor-prescribed with verified purity.',
  349.00,
  '/images/hb-trizepatide.png',
  'Weight Loss',
  true,
  true
);

-- Add Semaglutide variants
INSERT INTO product_variants (product_id, name, price, display_order, is_popular)
SELECT 
  id,
  '0.25mg - 30 Day Supply',
  249.00,
  1,
  false
FROM products WHERE slug = 'semaglutide';

INSERT INTO product_variants (product_id, name, price, display_order, is_popular)
SELECT 
  id,
  '0.5mg - 30 Day Supply',
  279.00,
  2,
  false
FROM products WHERE slug = 'semaglutide';

INSERT INTO product_variants (product_id, name, price, display_order, is_popular)
SELECT 
  id,
  '1.0mg - 30 Day Supply',
  299.00,
  3,
  true
FROM products WHERE slug = 'semaglutide';

INSERT INTO product_variants (product_id, name, price, display_order, is_popular)
SELECT 
  id,
  '1.5mg - 30 Day Supply',
  329.00,
  4,
  false
FROM products WHERE slug = 'semaglutide';

INSERT INTO product_variants (product_id, name, price, display_order, is_popular)
SELECT 
  id,
  '2.5mg - 30 Day Supply',
  359.00,
  5,
  false
FROM products WHERE slug = 'semaglutide';

INSERT INTO product_variants (product_id, name, price, display_order, is_popular)
SELECT 
  id,
  'Higher Dose - 30 Day Supply',
  379.00,
  6,
  false
FROM products WHERE slug = 'semaglutide';

-- Add Tirzepatide variants
INSERT INTO product_variants (product_id, name, price, display_order, is_popular)
SELECT 
  id,
  '2.5mg - 30 Day Supply',
  349.00,
  1,
  false
FROM products WHERE slug = 'tirzepatide';

INSERT INTO product_variants (product_id, name, price, display_order, is_popular)
SELECT 
  id,
  '5mg - 30 Day Supply',
  379.00,
  2,
  true
FROM products WHERE slug = 'tirzepatide';

INSERT INTO product_variants (product_id, name, price, display_order, is_popular)
SELECT 
  id,
  '7.5mg - 30 Day Supply',
  429.00,
  3,
  false
FROM products WHERE slug = 'tirzepatide';
