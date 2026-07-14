-- Definitive cleanup: Remove ALL weight-loss peptides and recreate properly
-- This script runs last to ensure clean state

-- Step 1: Delete ALL variants first (foreign key constraint)
DELETE FROM product_variants 
WHERE product_id IN (
  SELECT id FROM products 
  WHERE LOWER(name) LIKE '%semaglutide%' 
     OR LOWER(name) LIKE '%tirzepatide%'
     OR LOWER(handle) LIKE '%semaglutide%'
     OR LOWER(handle) LIKE '%tirzepatide%'
);

-- Step 2: Delete ALL products with these names
DELETE FROM products 
WHERE LOWER(name) LIKE '%semaglutide%' 
   OR LOWER(name) LIKE '%tirzepatide%'
   OR LOWER(handle) LIKE '%semaglutide%'
   OR LOWER(handle) LIKE '%tirzepatide%';

-- Step 3: Create ONLY the parent products
INSERT INTO products (name, handle, price, category, description, image_url, in_stock, featured)
VALUES 
(
  'Semaglutide',
  'semaglutide',
  249.00,
  'Weight Loss',
  'Doctor-prescribed GLP-1 receptor agonist for effective weight management. Available in multiple dosage strengths for your personalized treatment plan.',
  '/images/hbsemaglutide.png',
  true,
  true
),
(
  'Tirzepatide',
  'tirzepatide',
  349.00,
  'Weight Loss',
  'Dual GIP/GLP-1 receptor agonist providing superior weight loss results. Available in three dosage options for optimal effectiveness.',
  '/images/hb-trizepatide.png',
  true,
  true
);

-- Step 4: Add variants for Semaglutide
INSERT INTO product_variants (product_id, name, price, description, is_default)
SELECT 
  id,
  '0.25 mg - Starter Dose',
  249.00,
  '30-day supply - Medication only',
  true
FROM products WHERE handle = 'semaglutide';

INSERT INTO product_variants (product_id, name, price, description, is_default)
SELECT 
  id,
  '0.5 mg',
  279.00,
  '30-day supply - Medication only',
  false
FROM products WHERE handle = 'semaglutide';

INSERT INTO product_variants (product_id, name, price, description, is_default)
SELECT 
  id,
  '1.0 mg - Most Popular',
  299.00,
  '30-day supply - Medication only',
  false
FROM products WHERE handle = 'semaglutide';

INSERT INTO product_variants (product_id, name, price, description, is_default)
SELECT 
  id,
  '1.5 mg',
  329.00,
  '30-day supply - Medication only',
  false
FROM products WHERE handle = 'semaglutide';

INSERT INTO product_variants (product_id, name, price, description, is_default)
SELECT 
  id,
  '2.5 mg',
  359.00,
  '30-day supply - Medication only',
  false
FROM products WHERE handle = 'semaglutide';

INSERT INTO product_variants (product_id, name, price, description, is_default)
SELECT 
  id,
  'Higher Dose',
  379.00,
  '30-day supply - Medication only',
  false
FROM products WHERE handle = 'semaglutide';

-- Step 5: Add variants for Tirzepatide
INSERT INTO product_variants (product_id, name, price, description, is_default)
SELECT 
  id,
  '2.5 mg - Starter Dose',
  349.00,
  '30-day supply - Medication only',
  true
FROM products WHERE handle = 'tirzepatide';

INSERT INTO product_variants (product_id, name, price, description, is_default)
SELECT 
  id,
  '5 mg - Most Popular',
  379.00,
  '30-day supply - Medication only',
  false
FROM products WHERE handle = 'tirzepatide';

INSERT INTO product_variants (product_id, name, price, description, is_default)
SELECT 
  id,
  '7.5 mg',
  429.00,
  '30-day supply - Medication only',
  false
FROM products WHERE handle = 'tirzepatide';
