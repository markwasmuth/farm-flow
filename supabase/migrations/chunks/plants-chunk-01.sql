WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'front-of-house' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Kaleidoscope Abelia', 'good', 'Watering: Irrigation zone — weekly deep watering. Drought tolerant once established.

Fertilizer: Espoma Holly-tone or acidic slow-release. NOT 13-13-13.

Notes/Warnings: Semi-evergreen. Blooms summer–fall. Full sun for best color. Deer resistant.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Kaleidoscope Abelia', 'Abelia x grandiflora ''Kaleidoscope''', 10, 'YES', 'Watering: Irrigation zone — weekly deep watering. Drought tolerant once established.

Fertilizer: Espoma Holly-tone or acidic slow-release. NOT 13-13-13.

Notes/Warnings: Semi-evergreen. Blooms summer–fall. Full sun for best color. Deer resistant.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'front-of-house' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Winter Gem Boxwood', 'good', 'Watering: Irrigation zone — weekly. Good drainage essential.

Fertilizer: 10-10-10 balanced slow-release in spring ONLY.

Notes/Warnings: ⚠️ Do NOT shear with wet foliage — spreads boxwood blight. Never fertilize in fall.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Winter Gem Boxwood', 'Buxus microphylla ''Winter Gem''', 9, 'YES', 'Watering: Irrigation zone — weekly. Good drainage essential.

Fertilizer: 10-10-10 balanced slow-release in spring ONLY.

Notes/Warnings: ⚠️ Do NOT shear with wet foliage — spreads boxwood blight. Never fertilize in fall.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'front-of-house' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Kanjiro Fall Camellia', 'good', 'Watering: Irrigation zone — consistently moist, never soggy.

Fertilizer: Espoma Camellia-tone or Holly-tone — acidic formula required.

Notes/Warnings: ⚠️ Fall bloomer Oct–Dec. NEVER prune in spring — removes buds. Acidic soil pH 5.5–6.5.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Kanjiro Fall Camellia', 'Camellia sasanqua ''Kanjiro''', 1, 'YES', 'Watering: Irrigation zone — consistently moist, never soggy.

Fertilizer: Espoma Camellia-tone or Holly-tone — acidic formula required.

Notes/Warnings: ⚠️ Fall bloomer Oct–Dec. NEVER prune in spring — removes buds. Acidic soil pH 5.5–6.5.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'front-of-house' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Fritz Huber Prostrate Plum Yew', 'good', 'Watering: Irrigation zone — drought tolerant once established.

Fertilizer: 10-10-10 balanced slow-release once in spring.

Notes/Warnings: Best deer-resistant shade-tolerant yew substitute. Slow growing, very reliable.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Fritz Huber Prostrate Plum Yew', 'Cephalotaxus harringtonia ''Fritz Huber''', 10, 'YES', 'Watering: Irrigation zone — drought tolerant once established.

Fertilizer: 10-10-10 balanced slow-release once in spring.

Notes/Warnings: Best deer-resistant shade-tolerant yew substitute. Slow growing, very reliable.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'front-of-house' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Gold Mop Falsecypress', 'good', 'Watering: Irrigation zone — weekly first 2 years.

Fertilizer: 10-10-10 slow-release once in early spring.

Notes/Warnings: Full sun for gold color — shade turns it green. Protect from winter wind.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Gold Mop Falsecypress', 'Chamaecyparis pisifera ''Golden Mops''', 1, 'YES', 'Watering: Irrigation zone — weekly first 2 years.

Fertilizer: 10-10-10 slow-release once in early spring.

Notes/Warnings: Full sun for gold color — shade turns it green. Protect from winter wind.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'front-of-house' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Frostproof Gardenia', 'good', 'Watering: Irrigation zone — consistently moist in summer.

Fertilizer: Espoma Gardenia-tone or Camellia-Azalea fertilizer — NOT 13-13-13. High iron required.

Notes/Warnings: ⚠️ NEVER fertilize in fall. Yellow leaves = iron deficiency. Acidic soil essential pH 5.5–6.5.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Frostproof Gardenia', 'Gardenia jasminoides ''Frostproof''', 8, 'YES', 'Watering: Irrigation zone — consistently moist in summer.

Fertilizer: Espoma Gardenia-tone or Camellia-Azalea fertilizer — NOT 13-13-13. High iron required.

Notes/Warnings: ⚠️ NEVER fertilize in fall. Yellow leaves = iron deficiency. Acidic soil essential pH 5.5–6.5.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'front-of-house' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Jazz Hands Mini Loropetalum', 'good', 'Watering: Irrigation zone — weekly first year.

Fertilizer: Holly-tone or Espoma Azalea-tone acidic formula spring only.

Notes/Warnings: ⚠️ NEVER prune in winter — removes bloom buds. Acidic soil required.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Jazz Hands Mini Loropetalum', 'Loropetalum chinense ''Beni Hime''', 7, 'YES', 'Watering: Irrigation zone — weekly first year.

Fertilizer: Holly-tone or Espoma Azalea-tone acidic formula spring only.

Notes/Warnings: ⚠️ NEVER prune in winter — removes bloom buds. Acidic soil required.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'front-of-house' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Chinese Shrub Yew / Podocarpus', 'good', 'Watering: Irrigation zone — drought tolerant once established.

Fertilizer: 10-10-10 balanced slow-release once in spring.

Notes/Warnings: Excellent formal hedge/screen. Heat, drought, salt tolerant.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Chinese Shrub Yew / Podocarpus', 'Podocarpus macrophyllus ''Maki''', 2, 'YES', 'Watering: Irrigation zone — drought tolerant once established.

Fertilizer: 10-10-10 balanced slow-release once in spring.

Notes/Warnings: Excellent formal hedge/screen. Heat, drought, salt tolerant.' FROM new_asset;