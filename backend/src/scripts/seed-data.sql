-- Script de seed pour données de test

-- Catégories
INSERT INTO categories (id, name, description, display_order, created_at)
VALUES 
  (gen_random_uuid(), 'Entrées', 'Nos entrées françaises', 1, NOW()),
  (gen_random_uuid(), 'Plats', 'Plats principaux', 2, NOW()),
  (gen_random_uuid(), 'Desserts', 'Desserts traditionnels', 3, NOW()),
  (gen_random_uuid(), 'Boissons', 'Boissons chaudes et froides', 4, NOW())
ON CONFLICT DO NOTHING;

-- Produits
INSERT INTO products (id, name, description, price, category_id, image_url, available, allergens, created_at, updated_at)
SELECT 
  gen_random_uuid(),
  'Soupe à l''oignon',
  'Soupe traditionnelle française aux oignons caramélisés, gratinée au fromage',
  3500,
  (SELECT id FROM categories WHERE name = 'Entrées' LIMIT 1),
  NULL,
  true,
  '["lactose"]'::jsonb,
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Soupe à l''oignon');

INSERT INTO products (id, name, description, price, category_id, image_url, available, allergens, created_at, updated_at)
SELECT 
  gen_random_uuid(),
  'Coq au Vin',
  'Poulet mijoté au vin rouge avec champignons et lardons',
  8500,
  (SELECT id FROM categories WHERE name = 'Plats' LIMIT 1),
  NULL,
  true,
  '[]'::jsonb,
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Coq au Vin');

INSERT INTO products (id, name, description, price, category_id, image_url, available, allergens, created_at, updated_at)
SELECT 
  gen_random_uuid(),
  'Bouillabaisse',
  'Soupe de poissons méditerranéenne traditionnelle',
  12000,
  (SELECT id FROM categories WHERE name = 'Plats' LIMIT 1),
  NULL,
  true,
  '["poisson", "crustacés"]'::jsonb,
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Bouillabaisse');

INSERT INTO products (id, name, description, price, category_id, image_url, available, allergens, created_at, updated_at)
SELECT 
  gen_random_uuid(),
  'Tarte Tatin',
  'Tarte aux pommes renversée caramélisée',
  4500,
  (SELECT id FROM categories WHERE name = 'Desserts' LIMIT 1),
  NULL,
  true,
  '["gluten", "lactose"]'::jsonb,
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Tarte Tatin');

INSERT INTO products (id, name, description, price, category_id, image_url, available, allergens, created_at, updated_at)
SELECT 
  gen_random_uuid(),
  'Café Expresso',
  'Café expresso italien',
  1500,
  (SELECT id FROM categories WHERE name = 'Boissons' LIMIT 1),
  NULL,
  true,
  '[]'::jsonb,
  NOW(),
  NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Café Expresso');

