WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'side-yard-tiftuf-side' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Blue Pacific Shore Juniper', 'good', 'Watering: Irrigation zone — drought tolerant once established.

Fertilizer: Slow-release evergreen fertilizer once in spring. Very low needs.

Notes/Warnings: Low ground cover 6–8''W. Salt/heat/drought tolerant. Excellent weed suppressor. Full sun.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Blue Pacific Shore Juniper', 'Juniperus conferta ''Blue Pacific''', 20, 'YES', 'Watering: Irrigation zone — drought tolerant once established.

Fertilizer: Slow-release evergreen fertilizer once in spring. Very low needs.

Notes/Warnings: Low ground cover 6–8''W. Salt/heat/drought tolerant. Excellent weed suppressor. Full sun.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'barn-apartment' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Firepower Nandina', 'good', 'Watering: ⚠️ NO IRRIGATION — hand water weekly first year.

Fertilizer: 10-10-10 slow-release at base once in early spring.

Notes/Warnings: ⚠️ NO IRRIGATION. Lime green spring/summer → brilliant red fall/winter. ⚠️ TOXIC to pets/wildlife.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Firepower Nandina', 'Nandina domestica ''Firepower''', 7, 'NO', 'Watering: ⚠️ NO IRRIGATION — hand water weekly first year.

Fertilizer: 10-10-10 slow-release at base once in early spring.

Notes/Warnings: ⚠️ NO IRRIGATION. Lime green spring/summer → brilliant red fall/winter. ⚠️ TOXIC to pets/wildlife.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'riding-ring-end' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Christmas Jewel Holly', 'good', 'Watering: ⚠️ NO IRRIGATION — hand water weekly first year.

Fertilizer: Espoma Holly-tone acidic fertilizer spring and light fall.

Notes/Warnings: ⚠️ NO IRRIGATION. Self-pollinating. Red berries late summer–winter. Pyramidal shape. Deer resistant.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Christmas Jewel Holly', 'Ilex x ''Christmas Jewel''', 5, 'NO', 'Watering: ⚠️ NO IRRIGATION — hand water weekly first year.

Fertilizer: Espoma Holly-tone acidic fertilizer spring and light fall.

Notes/Warnings: ⚠️ NO IRRIGATION. Self-pollinating. Red berries late summer–winter. Pyramidal shape. Deer resistant.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'tiftuf-bermuda-lawn' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'TifTuf Bermuda Lawn', 'good', 'Watering: Irrigation system — 1–1.5" per week growing season. Early morning only.

Fertilizer: ⭐ MANAGED BY CAROLINA TURF — do NOT double-fertilize. High-nitrogen formula when self-applying.

Notes/Warnings: ⚠️ PROFESSIONALLY MANAGED by Carolina Turf (888-215-0073). Coordinate all treatments with them. Goes dormant (brown) after first frost.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'TifTuf Bermuda Lawn', 'Cynodon dactylon ''TifTuf''', NULL, 'YES', 'Watering: Irrigation system — 1–1.5" per week growing season. Early morning only.

Fertilizer: ⭐ MANAGED BY CAROLINA TURF — do NOT double-fertilize. High-nitrogen formula when self-applying.

Notes/Warnings: ⚠️ PROFESSIONALLY MANAGED by Carolina Turf (888-215-0073). Coordinate all treatments with them. Goes dormant (brown) after first frost.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'tahoma-31-bermuda-lawn' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Tahoma 31 Bermuda Lawn', 'good', 'Watering: Irrigation system — water at first sign of wilt. Uses 18% less water than TifTuf.

Fertilizer: ⭐ MANAGED BY CAROLINA TURF — do NOT double-fertilize. Uses 50–75% less N than standard bermuda.

Notes/Warnings: ⚠️ PROFESSIONALLY MANAGED by Carolina Turf (888-215-0073). Oklahoma State University origin. Athletic field grade. Watch for spring dead spot.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Tahoma 31 Bermuda Lawn', 'Cynodon dactylon ''Tahoma 31''', NULL, 'YES', 'Watering: Irrigation system — water at first sign of wilt. Uses 18% less water than TifTuf.

Fertilizer: ⭐ MANAGED BY CAROLINA TURF — do NOT double-fertilize. Uses 50–75% less N than standard bermuda.

Notes/Warnings: ⚠️ PROFESSIONALLY MANAGED by Carolina Turf (888-215-0073). Oklahoma State University origin. Athletic field grade. Watch for spring dead spot.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'fescue-lawn-house' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Tall Fescue Lawn (House)', 'good', 'Watering: Irrigation system — 1–1.5" per week year-round. Deep 2–3x per week.

Fertilizer: ⭐ PRIMARY feed in FALL (Sept–Nov) — opposite of bermuda. Light spring feeding only.

Notes/Warnings: ⚠️ Fertilize primarily in FALL not spring. Overseed Sept 1–Oct 15. NEVER mow below 3". Brown patch fungus risk in hot/humid summers.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Tall Fescue Lawn (House)', 'Festuca arundinacea', NULL, 'YES', 'Watering: Irrigation system — 1–1.5" per week year-round. Deep 2–3x per week.

Fertilizer: ⭐ PRIMARY feed in FALL (Sept–Nov) — opposite of bermuda. Light spring feeding only.

Notes/Warnings: ⚠️ Fertilize primarily in FALL not spring. Overseed Sept 1–Oct 15. NEVER mow below 3". Brown patch fungus risk in hot/humid summers.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'horse-pasture' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Horse Pasture Fescue (9 acres)', 'good', 'Watering: Rain-fed only — 9 acres, no irrigation.

Fertilizer: Pasture-grade nitrogen split 2–3x/year. Manure applied April 2026 counts as one application.

Notes/Warnings: ⚠️ MANURE APPLIED APRIL 2026. ⚠️ CRITICAL: Confirm endophyte status with vet if pregnant mares present — infected fescue causes toxicosis. Rotate grazing if possible.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Horse Pasture Fescue (9 acres)', 'Festuca arundinacea (Pasture)', NULL, 'NO', 'Watering: Rain-fed only — 9 acres, no irrigation.

Fertilizer: Pasture-grade nitrogen split 2–3x/year. Manure applied April 2026 counts as one application.

Notes/Warnings: ⚠️ MANURE APPLIED APRIL 2026. ⚠️ CRITICAL: Confirm endophyte status with vet if pregnant mares present — infected fescue causes toxicosis. Rotate grazing if possible.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'potted-citrus' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Potted Lemon & Lime Trees', 'good', 'Watering: Container — water when top 1–2" dry. Daily in summer heat. Very sparingly indoors in winter.

Fertilizer: Espoma Citrus-tone monthly April–Sept. NOT general fertilizers — citrus needs specific micronutrients.

Notes/Warnings: ⭐ Move OUTDOORS mid-April (after frost). Bring INDOORS when nights below 50°F (mid-Oct). Future greenhouse planned.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Potted Lemon & Lime Trees', 'Citrus limon / Citrus aurantiifolia', NULL, 'Manual', 'Watering: Container — water when top 1–2" dry. Daily in summer heat. Very sparingly indoors in winter.

Fertilizer: Espoma Citrus-tone monthly April–Sept. NOT general fertilizers — citrus needs specific micronutrients.

Notes/Warnings: ⭐ Move OUTDOORS mid-April (after frost). Bring INDOORS when nights below 50°F (mid-Oct). Future greenhouse planned.' FROM new_asset;