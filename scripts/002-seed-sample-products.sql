-- Delete existing products first
DELETE FROM products;

-- Insert all Homebody peptide products with actual images
INSERT INTO products (name, slug, description, price, image_url, category, featured, in_stock) VALUES
(
  'Thymosin Alpha-1 10mg',
  'thymosin-alpha-1-10mg',
  'Thymosin Alpha-1 is a powerful immune-modulating peptide that supports immune system function and overall wellness. Doctor-prescribed with verified purity for optimal health.',
  129.99,
  '/images/peptides/thymosin-alpha-1.png',
  'Immune Support',
  true,
  true
),
(
  'TB-500 5mg',
  'tb-500-5mg',
  'Thymosin Beta-4 fragment promotes accelerated healing and recovery. Supports tissue repair, reduces inflammation, and enhances flexibility. Scientifically formulated for optimal results.',
  94.99,
  '/images/peptides/tb-500.png',
  'Healing & Recovery',
  true,
  true
),
(
  'Melatonin 10mg',
  'melatonin-10mg',
  'High-purity melatonin peptide for sleep optimization and circadian rhythm regulation. Supports deep restorative sleep and overall recovery. Doctor-prescribed quality.',
  49.99,
  '/images/peptides/melatonin.png',
  'Sleep & Recovery',
  false,
  true
),
(
  'DSIP 5mg',
  'dsip-5mg',
  'Delta Sleep-Inducing Peptide promotes natural sleep patterns and stress reduction. Supports deep sleep cycles and overall relaxation. Verified purity and potency.',
  79.99,
  '/images/peptides/dsip.png',
  'Sleep & Recovery',
  false,
  true
),
(
  'Kisspeptin-1 5mg',
  'kisspeptin-1-5mg',
  'Kisspeptin-1 supports reproductive health and hormonal balance. Scientifically formulated to enhance natural hormone production and overall vitality.',
  119.99,
  '/images/peptides/kisspeptin-1.png',
  'Hormone Support',
  true,
  true
),
(
  'IJC-1295 2mg',
  'ijc-1295-2mg',
  'Modified growth hormone releasing hormone analog. Enhances protein synthesis, promotes fat loss, and improves recovery. Long-lasting effects with verified purity.',
  89.99,
  '/images/peptides/ijc-1295.png',
  'Performance & Growth',
  false,
  true
),
(
  'Semax 30mg',
  'semax-30mg',
  'Nootropic peptide that supports cognitive function, focus, and mental clarity. Enhances memory and learning capacity. Doctor-prescribed for optimal brain health.',
  99.99,
  '/images/peptides/semax.png',
  'Cognitive Enhancement',
  true,
  true
),
(
  'PT-141 10mg',
  'pt-141-10mg',
  'Melanocortin receptor agonist that supports sexual wellness and vitality. Scientifically formulated for enhanced intimate health. Verified purity and potency.',
  109.99,
  '/images/peptides/pt-141.png',
  'Wellness & Vitality',
  false,
  true
),
(
  'Ipamorelin 5mg',
  'ipamorelin-5mg',
  'Growth hormone secretagogue that supports lean muscle growth, fat loss, and improved sleep quality. Doctor-prescribed for anti-aging and performance enhancement.',
  84.99,
  '/images/peptides/ipamorelin.png',
  'Performance & Growth',
  true,
  true
),
(
  'LL-37 5mg',
  'll-37-5mg',
  'Antimicrobial peptide with immune-supporting properties. Promotes natural defense mechanisms and overall wellness. Scientifically formulated with verified purity.',
  139.99,
  '/images/peptides/ll-37.png',
  'Immune Support',
  false,
  true
);
