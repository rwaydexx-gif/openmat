-- Final comprehensive script to add all products
-- This works with the existing products table structure

-- First, delete ALL existing products to start fresh
DELETE FROM products;

-- Add Semaglutide (single product, we'll handle variants in UI later)
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'Semaglutide - 30 Day Supply',
  'semaglutide',
  'GLP-1 receptor agonist for effective weight loss. Reduces appetite and improves glucose control. Doctor-prescribed with medical supervision.',
  249.00,
  'Weight Loss',
  '/images/hbsemaglutide.png',
  true,
  true
);

-- Add Tirzepatide (single product)
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'Tirzepatide - 30 Day Supply',
  'tirzepatide',
  'Dual GIP/GLP-1 receptor agonist for superior weight loss results. More effective than single-action peptides. Doctor-prescribed for optimal results.',
  349.00,
  'Weight Loss',
  '/images/hb-trizepatide.png',
  true,
  true
);

-- Add NAD+ 
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'NAD+ 80mg - 30 Day Supply',
  'nad-plus',
  'Boost cellular energy and support healthy aging. NAD+ is essential for mitochondrial function and DNA repair. Supports metabolism and cognitive function.',
  199.00,
  'Anti-Aging',
  '/images/peptides/nad-plus.png',
  true,
  true
);

-- Add Methylene Blue
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'Methylene Blue - 30 Day Supply',
  'methylene-blue',
  'Powerful cognitive enhancer and mitochondrial support. Improves memory, focus, and neuroprotection. Supports brain health and cellular energy.',
  149.00,
  'Cognitive',
  '/images/peptides/methylene-blue.png',
  true,
  true
);

-- Add AOD-9604/MOTS-C Tesamorelin
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'AOD-9604 / MOTS-C Tesamorelin - 30 Day Supply',
  'aod-9604-mots-c-tesamorelin',
  'Powerful fat-burning peptide combination. Targets stubborn fat while preserving muscle mass. Enhances metabolism and body composition.',
  189.00,
  'Fat Loss',
  '/images/homebody-20injectables.png',
  true,
  true
);

-- Add B12 Injections
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'B12 Injections - 30 Day Supply',
  'b12-injections',
  'Essential vitamin B12 for energy and metabolism. Supports red blood cell formation and nervous system health. Boosts energy levels naturally.',
  129.00,
  'Wellness',
  '/images/homebody-20injectables.png',
  false,
  true
);

-- Add CJC-1295/Ipamorelin
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'CJC-1295 / Ipamorelin - 30 Day Supply',
  'cjc-1295-ipamorelin',
  'Growth hormone secretagogue combination for muscle growth and recovery. Improves sleep quality and body composition. Supports anti-aging goals.',
  279.00,
  'Performance',
  '/images/homebody-20injectables.png',
  true,
  true
);

-- Add Epithalon / GHK-Cu
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'Epithalon / GHK-Cu - 30 Day Supply',
  'epithalon-ghk-cu',
  'Powerful anti-aging peptide combination. Supports telomere health and tissue regeneration. Promotes skin health and longevity.',
  219.00,
  'Anti-Aging',
  '/images/homebody-20injectables.png',
  false,
  true
);

-- Add Epithalon (standalone)
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'Epithalon - 30 Day Supply',
  'epithalon',
  'Longevity peptide for cellular health. Supports telomere length and healthy aging. Improves sleep and overall vitality.',
  199.00,
  'Anti-Aging',
  '/images/homebody-20injectables.png',
  false,
  true
);

-- Add Erectile Dysfunction (Tadalafil)
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'Erectile Dysfunction (Tadalafil) - 30 Day Supply',
  'erectile-dysfunction-tadalafil',
  'Effective treatment for erectile dysfunction. Long-lasting support for sexual health. Doctor-prescribed for optimal results.',
  139.00,
  'Sexual Health',
  '/images/homebody-20injectables.png',
  false,
  true
);

-- Add Glutathione 5mg
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'Glutathione 5mg - 30 Day Supply',
  'glutathione',
  'Master antioxidant for detoxification and immune support. Brightens skin and supports liver health. Essential for cellular protection.',
  179.00,
  'Wellness',
  '/images/homebody-20injectables.png',
  false,
  true
);

-- Add Hair Loss (Finasteride/Minoxidil)
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'Hair Loss (Finasteride/Minoxidil) - 30 Day Supply',
  'hair-loss-finasteride-minoxidil',
  'Comprehensive hair restoration therapy. Prevents hair loss and promotes regrowth. Doctor-supervised treatment for best results.',
  139.00,
  'Hair Health',
  '/images/homebody-20injectables.png',
  false,
  true
);

-- Add MOTS-C 5mg
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'MOTS-C 5mg - 30 Day Supply',
  'mots-c',
  'Mitochondrial-derived peptide for metabolic health. Improves insulin sensitivity and fat burning. Supports energy and weight management.',
  199.00,
  'Fat Loss',
  '/images/homebody-20injectables.png',
  false,
  true
);

-- Add PT-141 5mg
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'PT-141 5mg - 30 Day Supply',
  'pt-141',
  'Enhances sexual desire and arousal. Works for both men and women. Supports overall sexual wellness and satisfaction.',
  199.00,
  'Sexual Health',
  '/images/homebody-20injectables.png',
  false,
  true
);

-- Add Semax / Selank
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'Semax / Selank - 30 Day Supply',
  'semax-selank',
  'Nootropic peptide combination for cognitive enhancement. Reduces anxiety while improving focus. Supports mental clarity and mood.',
  199.00,
  'Cognitive',
  '/images/homebody-20injectables.png',
  false,
  true
);

-- Add Sermorelin 5mg
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'Sermorelin 5mg - 30 Day Supply',
  'sermorelin',
  'Growth hormone releasing hormone for natural HGH production. Improves body composition and recovery. Supports anti-aging and vitality.',
  229.00,
  'Performance',
  '/images/homebody-20injectables.png',
  false,
  true
);

-- Add Tesamorelin / Ipamorelin
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'Tesamorelin / Ipamorelin - 30 Day Supply',
  'tesamorelin-ipamorelin',
  'Potent fat-burning and muscle-building combination. Reduces visceral fat effectively. Enhances body composition and metabolism.',
  229.00,
  'Fat Loss',
  '/images/homebody-20injectables.png',
  false,
  true
);

-- Add Tesamorelin (standalone)
INSERT INTO products (id, name, slug, description, price, category, image_url, featured, in_stock)
VALUES (
  gen_random_uuid(),
  'Tesamorelin - 30 Day Supply',
  'tesamorelin',
  'Targeted visceral fat reduction peptide. FDA-approved for lipodystrophy. Effective for stubborn abdominal fat loss.',
  229.00,
  'Fat Loss',
  '/images/homebody-20injectables.png',
  false,
  true
);
