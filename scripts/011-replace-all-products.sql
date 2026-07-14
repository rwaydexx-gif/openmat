-- Delete all existing non-weight-loss products (keep Semaglutide and Tirzepatide)
DELETE FROM products 
WHERE name NOT LIKE '%Semaglutide%' 
AND name NOT LIKE '%Tirzepatide%';

-- Insert all new Homebody peptide products from the pricing table
INSERT INTO products (name, slug, description, price, image_url, category, featured, in_stock) VALUES
(
  'AOD-9604 / MOTS-C Tesamorelin',
  'aod-9604-mots-c-tesamorelin',
  'Powerful combination peptide for fat loss and metabolic enhancement. AOD-9604 targets stubborn fat, MOTS-C improves metabolism, and Tesamorelin reduces visceral fat. Doctor-prescribed for optimal body composition.',
  189.00,
  '/images/homebody-20injectables.png',
  'Weight Loss',
  true,
  true
),
(
  'B12 Injections',
  'b12-injections',
  'Essential vitamin B12 for energy, metabolism, and overall wellness. Supports healthy nervous system function and red blood cell formation. Quick-absorbing injectable formula.',
  129.00,
  '/images/homebody-20injectables.png',
  'Wellness',
  true,
  true
),
(
  'CJC-1295 / Ipamorelin',
  'cjc-1295-ipamorelin',
  'Synergistic growth hormone secretagogue combination. Promotes lean muscle growth, fat loss, improved sleep quality, and enhanced recovery. Doctor-prescribed for anti-aging and performance.',
  279.00,
  '/images/homebody-20injectables.png',
  'Performance',
  true,
  true
),
(
  'Epithalon / GHK-Cu',
  'epithalon-ghk-cu',
  'Anti-aging peptide combination. Epithalon supports telomere health and longevity, while GHK-Cu promotes skin regeneration and wound healing. Comprehensive anti-aging solution.',
  219.00,
  '/images/homebody-20injectables.png',
  'Anti-Aging',
  true,
  true
),
(
  'Epithalon 2mg',
  'epithalon-2mg',
  'Telomere-lengthening peptide that supports longevity and cellular health. Promotes healthy aging, improved sleep patterns, and overall vitality. Scientifically formulated.',
  199.00,
  '/images/homebody-20injectables.png',
  'Anti-Aging',
  false,
  true
),
(
  'Erectile Dysfunction (Tadalafil)',
  'erectile-dysfunction-tadalafil',
  'Effective treatment for erectile dysfunction. Tadalafil improves blood flow for enhanced performance and confidence. Doctor-prescribed for optimal results.',
  139.00,
  '/images/homebody-20injectables.png',
  'Sexual Health',
  true,
  true
),
(
  'Glutathione 5mg',
  'glutathione-5mg',
  'Master antioxidant for detoxification and cellular health. Supports immune function, skin health, and overall wellness. Verified purity and potency.',
  179.00,
  '/images/homebody-20injectables.png',
  'Wellness',
  false,
  true
),
(
  'Hair Loss (Finasteride/Minoxidil)',
  'hair-loss-finasteride-minoxidil',
  'Comprehensive hair restoration treatment. Finasteride blocks DHT while Minoxidil stimulates hair growth. Doctor-prescribed for proven results.',
  139.00,
  '/images/homebody-20injectables.png',
  'Hair Health',
  true,
  true
),
(
  'MOTS-C 5mg',
  'mots-c-5mg',
  'Mitochondrial-derived peptide that enhances metabolism and energy production. Supports insulin sensitivity, fat loss, and overall metabolic health. Scientifically formulated.',
  199.00,
  '/images/homebody-20injectables.png',
  'Weight Loss',
  false,
  true
),
(
  'NAD+',
  'nad-plus',
  'Essential coenzyme for cellular energy and DNA repair. Supports anti-aging, cognitive function, and overall vitality. Doctor-prescribed for optimal wellness.',
  199.00,
  '/images/peptides/nad-plus.png', -- Updated to use specific NAD+ product image
  'Anti-Aging',
  true,
  true
),
(
  'PT-141 5mg',
  'pt-141-5mg',
  'Melanocortin receptor agonist for enhanced sexual wellness. Supports libido and intimate health for both men and women. Verified purity and effectiveness.',
  199.00,
  '/images/homebody-20injectables.png',
  'Sexual Health',
  false,
  true
),
(
  'Semax / Selank',
  'semax-selank',
  'Nootropic peptide combination for cognitive enhancement. Semax boosts focus and memory, while Selank reduces anxiety. Supports optimal brain function.',
  199.00,
  '/images/homebody-20injectables.png',
  'Cognitive',
  true,
  true
),
(
  'Sermorelin 5mg',
  'sermorelin-5mg',
  'Growth hormone releasing hormone analog. Promotes natural GH production, improved body composition, better sleep, and enhanced recovery. Doctor-prescribed.',
  229.00,
  '/images/homebody-20injectables.png',
  'Performance',
  false,
  true
),
(
  'Tesamorelin / Ipamorelin',
  'tesamorelin-ipamorelin',
  'Powerful GH secretagogue combination. Reduces visceral fat, builds lean muscle, and improves recovery. Comprehensive body recomposition solution.',
  229.00,
  '/images/homebody-20injectables.png',
  'Weight Loss',
  true,
  true
),
(
  'Tesamorelin',
  'tesamorelin',
  'Growth hormone releasing hormone for visceral fat reduction. Specifically targets abdominal fat while preserving lean muscle. Doctor-prescribed for body composition.',
  229.00,
  '/images/homebody-20injectables.png',
  'Weight Loss',
  false,
  true
),
-- Updated Methylene Blue with specific product image
(
  'Methylene Blue',
  'methylene-blue',
  'Mitochondrial enhancer and neuroprotective compound. Supports cognitive function, energy production, and cellular health. Scientifically formulated for optimal results.',
  149.00,
  '/images/peptides/methylene-blue.png',
  'Cognitive',
  false,
  true
);
