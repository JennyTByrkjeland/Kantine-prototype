-- db/seed.sql
-- Reference data the app needs in every environment, including the real database.
-- Run after schema.sql. Safe to run twice.

-- The 14 major allergens (EU/EØS). Names are categories, not ingredients,
-- so a dish containing rye is registered as "Gluten".
INSERT INTO allergens (name, description) VALUES
  ('Gluten',      'Hvete, rug, bygg, havre og andre kornsorter som inneholder gluten'),
  ('Skalldyr',    'Reker, krabbe, hummer og lignende'),
  ('Egg',         'Egg og produkter av egg'),
  ('Fisk',        'Fisk og produkter av fisk'),
  ('Peanøtter',   'Peanøtter og produkter av peanøtter'),
  ('Soya',        'Soyabønner og produkter av soya'),
  ('Melk',        'Melk og meieriprodukter, inkludert laktose'),
  ('Nøtter',      'Mandel, hasselnøtt, valnøtt, cashewnøtt, pekannøtt, paranøtt, pistasjnøtt og macadamianøtt'),
  ('Selleri',     'Selleri, inkludert sellerirot'),
  ('Sennep',      'Sennep og produkter av sennep'),
  ('Sesamfrø',    'Sesamfrø og produkter av sesamfrø'),
  ('Sulfitt',     'Svoveldioksid og sulfitter i konsentrasjoner over 10 mg/kg eller 10 mg/liter'),
  ('Lupin',       'Lupin og produkter av lupin'),
  ('Bløtdyr',     'Blåskjell, østers, blekksprut, snegler og lignende')
ON CONFLICT DO NOTHING;

-- The application role that grants access to the admin API.
-- This is an application role in the roles table, not a PostgreSQL login role.
INSERT INTO roles (name) VALUES ('admin') ON CONFLICT DO NOTHING;