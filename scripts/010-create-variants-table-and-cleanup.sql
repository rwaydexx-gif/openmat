-- Step 1: Create the product_variants table
CREATE TABLE IF NOT EXISTS product_variants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  sku TEXT,
  in_stock BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Step 2: Delete ALL existing Semaglutide and Tirzepatide products
DELETE FROM products WHERE LOWER(name) LIKE '%semaglutide%';
DELETE FROM products WHERE LOWER(name) LIKE '%tirzepatide%';

-- Step 3: Create parent Semaglutide product
INSERT INTO products (id, name, slug, description, price, category, featured, in_stock, image_url)
VALUES (
  gen_random_uuid(),
  'Semaglutide',
  'semaglutide',
  'Proven GLP-1 receptor agonist for weight loss. Choose your dosage based on your treatment plan. 30-day supply. Doctor-prescribed and verified purity.',
  249.00,
  'Weight Loss',
  true,
  true,
  '/images/hbsemaglutide.png'
);

-- Step 4: Add Semaglutide variants
INSERT INTO product_variants (product_id, name, price, display_order, in_stock)
SELECT 
  p.id,
  '0.25mg - 30 Day Supply (Starter)',
  249.00,
  1,
  true
FROM products p WHERE p.slug = 'semaglutide';

INSERT INTO product_variants (product_id, name, price, display_order, in_stock)
SELECT 
  p.id,
  '0.5mg - 30 Day Supply',
  279.00,
  2,
  true
FROM products p WHERE p.slug = 'semaglutide';

INSERT INTO product_variants (product_id, name, price, display_order, in_stock)
SELECT 
  p.id,
  '1.0mg - 30 Day Supply (Most Popular)',
  299.00,
  3,
  true
FROM products p WHERE p.slug = 'semaglutide';

INSERT INTO product_variants (product_id, name, price, display_order, in_stock)
SELECT 
  p.id,
  '1.5mg - 30 Day Supply',
  329.00,
  4,
  true
FROM products p WHERE p.slug = 'semaglutide';

INSERT INTO product_variants (product_id, name, price, display_order, in_stock)
SELECT 
  p.id,
  '2.5mg - 30 Day Supply',
  359.00,
  5,
  true
FROM products p WHERE p.slug = 'semaglutide';

INSERT INTO product_variants (product_id, name, price, display_order, in_stock)
SELECT 
  p.id,
  'Higher Dose - 30 Day Supply',
  379.00,
  6,
  true
FROM products p WHERE p.slug = 'semaglutide';

-- Step 5: Create parent Tirzepatide product
INSERT INTO products (id, name, slug, description, price, category, featured, in_stock, image_url)
VALUES (
  gen_random_uuid(),
  'Tirzepatide',
  'tirzepatide',
  'Advanced dual GIP/GLP-1 receptor agonist for superior weight loss. Choose your dosage. 30-day supply. Doctor-prescribed with verified purity.',
  349.00,
  'Weight Loss',
  true,
  true,
  '/images/hb-trizepatide.png'
);

-- Step 6: Add Tirzepatide variants
INSERT INTO product_variants (product_id, name, price, display_order, in_stock)
SELECT 
  p.id,
  '2.5mg - 30 Day Supply (Starter)',
  349.00,
  1,
  true
FROM products p WHERE p.slug = 'tirzepatide';

INSERT INTO product_variants (product_id, name, price, display_order, in_stock)
SELECT 
  p.id,
  '5mg - 30 Day Supply (Most Popular)',
  379.00,
  2,
  true
FROM products p WHERE p.slug = 'tirzepatide';

INSERT INTO product_variants (product_id, name, price, display_order, in_stock)
SELECT 
  p.id,
  '7.5mg - 30 Day Supply',
  429.00,
  3,
  true
FROM products p WHERE p.slug = 'tirzepatide';
