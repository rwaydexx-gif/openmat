-- Create product_variants table
CREATE TABLE IF NOT EXISTS product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  sku TEXT,
  in_stock BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_product_variants_product_id ON product_variants(product_id);

-- Remove individual semaglutide products and create a single parent product
DELETE FROM products WHERE slug LIKE 'semaglutide-%';

-- Insert single Semaglutide parent product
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
);

-- Get the product ID for variants
DO $$
DECLARE
  sema_id UUID;
  tirz_id UUID;
BEGIN
  SELECT id INTO sema_id FROM products WHERE slug = 'semaglutide';
  
  -- Insert Semaglutide variants
  INSERT INTO product_variants (product_id, name, price, display_order) VALUES
    (sema_id, '0.25 mg (Starter Dose)', 249.00, 1),
    (sema_id, '0.5 mg', 279.00, 2),
    (sema_id, '1.0 mg (Most Popular)', 299.00, 3),
    (sema_id, '1.5 mg', 329.00, 4),
    (sema_id, '2.5 mg', 359.00, 5),
    (sema_id, 'Higher Dose', 379.00, 6);
END $$;

-- Remove individual tirzepatide products and create a single parent product
DELETE FROM products WHERE slug LIKE 'tirzepatide-%';

-- Insert single Tirzepatide parent product
INSERT INTO products (name, slug, description, price, image_url, category, in_stock, featured)
VALUES (
  'Tirzepatide - 30 Day Supply',
  'tirzepatide',
  'Dual GIP/GLP-1 receptor agonist offering superior weight loss results compared to single-receptor options. Enhances insulin secretion and appetite control. Doctor-prescribed with verified purity. Save $300-$500 vs competitors.',
  349.00,
  '/images/peptides/tirzepatide.png',
  'Weight Loss',
  true,
  true
);

-- Add Tirzepatide variants
DO $$
DECLARE
  tirz_id UUID;
BEGIN
  SELECT id INTO tirz_id FROM products WHERE slug = 'tirzepatide';
  
  -- Insert Tirzepatide variants
  INSERT INTO product_variants (product_id, name, price, display_order) VALUES
    (tirz_id, '2.5 mg (Starter Dose)', 349.00, 1),
    (tirz_id, '5 mg (Most Popular)', 379.00, 2),
    (tirz_id, '7.5 mg', 429.00, 3);
END $$;
