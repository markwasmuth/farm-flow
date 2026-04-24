WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'front-of-house' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'West Coast Schip Laurel', 'good', 'Watering: Irrigation zone — moderate needs.

Fertilizer: 10-10-10 balanced slow-release once in early spring.

Notes/Warnings: Use loppers NOT hedge shears — cut leaves brown. Dense screening hedge. Deer resistant.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'West Coast Schip Laurel', 'Prunus laurocerasus ''West Coast Schipkaensis''', 4, 'YES', 'Watering: Irrigation zone — moderate needs.

Fertilizer: 10-10-10 balanced slow-release once in early spring.

Notes/Warnings: Use loppers NOT hedge shears — cut leaves brown. Dense screening hedge. Deer resistant.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'driveway-rock-wall' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Pugster Blue Butterfly Bush', 'good', 'Watering: Irrigation zone — very drought tolerant once established.

Fertilizer: Espoma Flower-tone or flowering shrub granular in early spring.

Notes/Warnings: Blue-purple blooms summer–frost. Cut back 1/2 to 2/3 in spring for more blooms.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Pugster Blue Butterfly Bush', 'Buddleia x ''SMNBDBT''', 3, 'YES', 'Watering: Irrigation zone — very drought tolerant once established.

Fertilizer: Espoma Flower-tone or flowering shrub granular in early spring.

Notes/Warnings: Blue-purple blooms summer–frost. Cut back 1/2 to 2/3 in spring for more blooms.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'driveway-rock-wall' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Cinnamon Girl Distylium', 'good', 'Watering: Irrigation zone — drought tolerant once established.

Fertilizer: 10-10-10 balanced slow-release spring only. Do not over-fertilize.

Notes/Warnings: Compact boxwood alternative. Plum-purple new growth → blue-green. Disease resistant.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Cinnamon Girl Distylium', 'Distylium ''PIIDIST-V''', 20, 'YES', 'Watering: Irrigation zone — drought tolerant once established.

Fertilizer: 10-10-10 balanced slow-release spring only. Do not over-fertilize.

Notes/Warnings: Compact boxwood alternative. Plum-purple new growth → blue-green. Disease resistant.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'driveway-rock-wall' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Limelight Hydrangea', 'good', 'Watering: Irrigation zone — supplement in dry spells at bloom time.

Fertilizer: Espoma Rose-tone or woody plant fertilizer in spring.

Notes/Warnings: Blooms on new wood — spring prune is safe. Lime green → white → pink blooms July–Oct.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Limelight Hydrangea', 'Hydrangea paniculata ''Limelight''', 3, 'YES', 'Watering: Irrigation zone — supplement in dry spells at bloom time.

Fertilizer: Espoma Rose-tone or woody plant fertilizer in spring.

Notes/Warnings: Blooms on new wood — spring prune is safe. Lime green → white → pink blooms July–Oct.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'driveway-rock-wall' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Cassian Dwarf Fountain Grass', 'good', 'Watering: Irrigation zone — drought tolerant once established.

Fertilizer: Light 10-10-10 spring only. Low fertility preferred — over-feeding = floppy growth.

Notes/Warnings: Cut back hard to 4–6" in late winter BEFORE new growth. Leave standing all winter for interest.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Cassian Dwarf Fountain Grass', 'Pennisetum alopecuroides ''Cassian''', 5, 'YES', 'Watering: Irrigation zone — drought tolerant once established.

Fertilizer: Light 10-10-10 spring only. Low fertility preferred — over-feeding = floppy growth.

Notes/Warnings: Cut back hard to 4–6" in late winter BEFORE new growth. Leave standing all winter for interest.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'hill-by-driveway' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Little Gem Southern Magnolia', 'good', 'Watering: ⚠️ NO IRRIGATION — hand water deeply 2–3x/week first 3 months. Weekly year 1.

Fertilizer: 10-10-10 slow-release spring only. Bone meal optional for heavier bloom.

Notes/Warnings: ⚠️ NO IRRIGATION. Prune only after flowering — NEVER fall/winter. Blooms May–Oct.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Little Gem Southern Magnolia', 'Magnolia grandiflora ''Little Gem''', 1, 'NO', 'Watering: ⚠️ NO IRRIGATION — hand water deeply 2–3x/week first 3 months. Weekly year 1.

Fertilizer: 10-10-10 slow-release spring only. Bone meal optional for heavier bloom.

Notes/Warnings: ⚠️ NO IRRIGATION. Prune only after flowering — NEVER fall/winter. Blooms May–Oct.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'hill-by-driveway' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Cinnamon Girl Distylium', 'good', 'Watering: ⚠️ NO IRRIGATION — hand water weekly first season.

Fertilizer: 10-10-10 slow-release spring only — light feeding.

Notes/Warnings: ⚠️ NO IRRIGATION. Excellent hillside erosion control. Drought tolerant after year 1.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Cinnamon Girl Distylium', 'Distylium ''PIIDIST-V''', 20, 'NO', 'Watering: ⚠️ NO IRRIGATION — hand water weekly first season.

Fertilizer: 10-10-10 slow-release spring only — light feeding.

Notes/Warnings: ⚠️ NO IRRIGATION. Excellent hillside erosion control. Drought tolerant after year 1.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'hvac-pool-side' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Pugster Blue Butterfly Bush', 'good', 'Watering: Irrigation zone — drought tolerant once established.

Fertilizer: Espoma Flower-tone in early spring.

Notes/Warnings: Cut back 1/2 to 2/3 in spring. Blooms summer–frost. Attracts pollinators.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Pugster Blue Butterfly Bush', 'Buddleia x ''SMNBDBT''', 6, 'YES', 'Watering: Irrigation zone — drought tolerant once established.

Fertilizer: Espoma Flower-tone in early spring.

Notes/Warnings: Cut back 1/2 to 2/3 in spring. Blooms summer–frost. Attracts pollinators.' FROM new_asset;