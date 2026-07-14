-- Remove any duplicate individual Semaglutide and Tirzepatide products
-- Keep only the parent products with variants

DELETE FROM products WHERE slug IN (
  'semaglutide-025mg',
  'semaglutide-05mg',
  'semaglutide-10mg',
  'semaglutide-15mg',
  'semaglutide-25mg',
  'semaglutide-higher-dose',
  'tirzepatide-6ml',
  'tirzepatide-25mg',
  'tirzepatide-5mg',
  'tirzepatide-75mg'
);

-- Ensure the parent products exist with proper settings
INSERT INTO products (name, slug, description, price, image_url, category, in_stock, featured)
VALUES (
  'Semaglutide - 30 Day Supply',
  'semaglutide',
  'GLP-1 receptor agonist for appetite suppression and weight management. Helps control blood sugar and supports sustainable weight loss. Doctor-prescribed with verified purity. Save $300-$500 vs competitors.',
  249.00,
  '/images/peptides/semaglutide.png',
  'Weight Loss',
  true,
  true
),
(
  'Tirzepatide - 30 Day Supply',
  'tirzepatide',
  'Dual GIP/GLP-1 receptor agonist offering superior weight loss results compared to single-receptor options. Enhances insulin secretion and appetite control. Doctor-prescribed with verified purity. Save $300-$500 vs competitors.',
  349.00,
  '/images/peptides/tirzepatide.png',
  'Weight Loss',
  true,
  true
)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  image_url = EXCLUDED.image_url,
  category = EXCLUDED.category,
  featured = EXCLUDED.featured,
  in_stock = EXCLUDED.in_stock;

-- Ensure variants exist for both products
DO $$
DECLARE
  sema_id UUID;
  tirz_id UUID;
BEGIN
  SELECT id INTO sema_id FROM products WHERE slug = 'semaglutide';
  SELECT id INTO tirz_id FROM products WHERE slug = 'tirzepatide';
  
  -- Delete existing variants to avoid duplicates
  DELETE FROM product_variants WHERE product_id = sema_id;
  DELETE FROM product_variants WHERE product_id = tirz_id;
  
  -- Insert Semaglutide variants
  IF sema_id IS NOT NULL THEN
    INSERT INTO product_variants (product_id, name, price, display_order) VALUES
      (sema_id, '0.25 mg (Starter Dose)', 249.00, 1),
      (sema_id, '0.5 mg', 279.00, 2),
      (sema_id, '1.0 mg (Most Popular)', 299.00, 3),
      (sema_id, '1.5 mg', 329.00, 4),
      (sema_id, '2.5 mg', 359.00, 5),
      (sema_id, 'Higher Dose', 379.00, 6);
  END IF;
  
  -- Insert Tirzepatide variants
  IF tirz_id IS NOT NULL THEN
    INSERT INTO product_variants (product_id, name, price, display_order) VALUES
      (tirz_id, '2.5 mg (Starter Dose)', 349.00, 1),
      (tirz_id, '5 mg (Most Popular)', 379.00, 2),
      (tirz_id, '7.5 mg', 429.00, 3);
  END IF;
END $$;
