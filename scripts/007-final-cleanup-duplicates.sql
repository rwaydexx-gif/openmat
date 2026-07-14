-- Comprehensive cleanup to remove ALL duplicate Semaglutide and Tirzepatide products
-- This ensures only parent products with variants remain

-- Remove ALL products with semaglutide or tirzepatide in the name/slug
DELETE FROM products 
WHERE slug LIKE '%semaglutide%' 
   OR slug LIKE '%tirzepatide%'
   OR name LIKE '%Semaglutide%'
   OR name LIKE '%Tirzepatide%';

-- Now create ONLY the two parent products
INSERT INTO products (name, slug, description, price, image_url, category, in_stock, featured)
VALUES 
(
  'Semaglutide',
  'semaglutide',
  'GLP-1 receptor agonist for appetite suppression and weight management. Helps control blood sugar and supports sustainable weight loss. Doctor-prescribed with verified purity. Save $300-$500 vs competitors.',
  249.00,
  '/images/peptides/semaglutide.png',
  'Weight Loss',
  true,
  true
),
(
  'Tirzepatide',
  'tirzepatide',
  'Dual GIP/GLP-1 receptor agonist offering superior weight loss results compared to single-receptor options. Enhances insulin secretion and appetite control. Doctor-prescribed with verified purity. Save $300-$500 vs competitors.',
  349.00,
  '/images/peptides/tirzepatide.png',
  'Weight Loss',
  true,
  true
);

-- Add the variants for each product
DO $$
DECLARE
  sema_id UUID;
  tirz_id UUID;
BEGIN
  -- Get product IDs
  SELECT id INTO sema_id FROM products WHERE slug = 'semaglutide';
  SELECT id INTO tirz_id FROM products WHERE slug = 'tirzepatide';
  
  -- Insert Semaglutide variants (6 dosages)
  INSERT INTO product_variants (product_id, name, price, display_order) VALUES
    (sema_id, '0.25 mg (Starter Dose)', 249.00, 1),
    (sema_id, '0.5 mg', 279.00, 2),
    (sema_id, '1.0 mg (Most Popular)', 299.00, 3),
    (sema_id, '1.5 mg', 329.00, 4),
    (sema_id, '2.5 mg', 359.00, 5),
    (sema_id, 'Higher Dose', 379.00, 6);
  
  -- Insert Tirzepatide variants (3 dosages)
  INSERT INTO product_variants (product_id, name, price, display_order) VALUES
    (tirz_id, '2.5 mg (Starter Dose)', 349.00, 1),
    (tirz_id, '5 mg (Most Popular)', 379.00, 2),
    (tirz_id, '7.5 mg', 429.00, 3);
END $$;
