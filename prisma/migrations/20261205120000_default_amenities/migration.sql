INSERT INTO "Amenities" ("id", "name", "updatedAt")
SELECT defaults.id, defaults.name, CURRENT_TIMESTAMP
FROM (VALUES
  ('dbango-amenity-wifi', 'Wi-Fi'),
  ('dbango-amenity-ac', 'AC'),
  ('dbango-amenity-bathroom', 'Kamar mandi pribadi'),
  ('dbango-amenity-hot-water', 'Air panas'),
  ('dbango-amenity-breakfast', 'Sarapan'),
  ('dbango-amenity-parking', 'Parkir')
) AS defaults(id, name)
WHERE NOT EXISTS (
  SELECT 1 FROM "Amenities" existing WHERE lower(existing.name) = lower(defaults.name)
)
ON CONFLICT ("id") DO NOTHING;
