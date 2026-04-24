WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'pool-area' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Daruma Loropetalum', 'good', 'Watering: Irrigation zone — weekly first year.

Fertilizer: Holly-tone acidic fertilizer once in spring.

Notes/Warnings: Dwarf compact 2–3''. Burgundy foliage, pink fringe flowers spring. Acidic soil.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Daruma Loropetalum', 'Loropetalum chinensis v. r. ''Daruma''', 5, 'YES', 'Watering: Irrigation zone — weekly first year.

Fertilizer: Holly-tone acidic fertilizer once in spring.

Notes/Warnings: Dwarf compact 2–3''. Burgundy foliage, pink fringe flowers spring. Acidic soil.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'pool-area' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Red Drift Rose', 'good', 'Watering: Irrigation zone — morning watering only. Self-cleaning.

Fertilizer: Espoma Rose-tone spring and light late summer.

Notes/Warnings: ⚠️ NEVER prune fall/winter — hollow stems allow cold to reach roots. Ground cover rose.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Red Drift Rose', 'Rosa x Red Drift', 10, 'YES', 'Watering: Irrigation zone — morning watering only. Self-cleaning.

Fertilizer: Espoma Rose-tone spring and light late summer.

Notes/Warnings: ⚠️ NEVER prune fall/winter — hollow stems allow cold to reach roots. Ground cover rose.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'pool-area' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Windmill Palm', 'good', 'Watering: Irrigation zone — weekly first 2 years.

Fertilizer: Palm-specific 8-2-12 with micronutrients — NOT 13-13-13. Palms need specialized formula.

Notes/Warnings: ⚠️ Only remove COMPLETELY dead fronds — never green ones. Over-pruning weakens trunk permanently.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Windmill Palm', 'Trachycarpus fortunei', 2, 'YES', 'Watering: Irrigation zone — weekly first 2 years.

Fertilizer: Palm-specific 8-2-12 with micronutrients — NOT 13-13-13. Palms need specialized formula.

Notes/Warnings: ⚠️ Only remove COMPLETELY dead fronds — never green ones. Over-pruning weakens trunk permanently.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'side-yard-tiftuf-side' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Frostproof Gardenia', 'good', 'Watering: Irrigation zone — consistently moist in summer.

Fertilizer: Espoma Gardenia-tone — NOT 13-13-13. High iron required.

Notes/Warnings: ⚠️ NEVER fertilize in fall. Yellow leaves = iron deficiency. Acidic soil essential.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Frostproof Gardenia', 'Gardenia jasminoides ''Frostproof''', 14, 'YES', 'Watering: Irrigation zone — consistently moist in summer.

Fertilizer: Espoma Gardenia-tone — NOT 13-13-13. High iron required.

Notes/Warnings: ⚠️ NEVER fertilize in fall. Yellow leaves = iron deficiency. Acidic soil essential.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'side-yard-tiftuf-side' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Limelight Hydrangea', 'good', 'Watering: Irrigation zone — supplement in dry spells.

Fertilizer: Espoma Rose-tone in spring.

Notes/Warnings: Lime green → white → pink blooms July–Oct. Blooms on new wood.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Limelight Hydrangea', 'Hydrangea paniculata ''Limelight''', 3, 'YES', 'Watering: Irrigation zone — supplement in dry spells.

Fertilizer: Espoma Rose-tone in spring.

Notes/Warnings: Lime green → white → pink blooms July–Oct. Blooms on new wood.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'side-yard-tiftuf-side' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Sioux Crapemyrtle', 'good', 'Watering: Irrigation zone — weekly first 2 years.

Fertilizer: 10-10-10 low-nitrogen in spring only. High N = leaves not flowers.

Notes/Warnings: ⚠️ NEVER top prune (crape murder) — ruins natural form permanently. Pink blooms July–Sept.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Sioux Crapemyrtle', 'Lagerstroemia ''Sioux''', 1, 'YES', 'Watering: Irrigation zone — weekly first 2 years.

Fertilizer: 10-10-10 low-nitrogen in spring only. High N = leaves not flowers.

Notes/Warnings: ⚠️ NEVER top prune (crape murder) — ruins natural form permanently. Pink blooms July–Sept.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'side-yard-tiftuf-side' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Buds & Blooms Hybrid Dogwood', 'good', 'Watering: Irrigation zone — never let dry out completely in summer.

Fertilizer: 10-10-10 balanced slow-release once in spring. Do not over-fertilize.

Notes/Warnings: White spring blooms. Shallow roots — mulch is critical. Disease-resistant hybrid.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Buds & Blooms Hybrid Dogwood', 'Cornus florida x kousa', 1, 'YES', 'Watering: Irrigation zone — never let dry out completely in summer.

Fertilizer: 10-10-10 balanced slow-release once in spring. Do not over-fertilize.

Notes/Warnings: White spring blooms. Shallow roots — mulch is critical. Disease-resistant hybrid.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'side-yard-tiftuf-side' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Willow Oak', 'good', 'Watering: Irrigation zone — water deeply first 3 years.

Fertilizer: 10-10-10 for young trees only. Established oaks need little fertilizer.

Notes/Warnings: ⚠️ NEVER prune April–June — oak wilt risk. Native NC tree. 40–60'' mature height.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Willow Oak', 'Quercus phellos', 2, 'YES', 'Watering: Irrigation zone — water deeply first 3 years.

Fertilizer: 10-10-10 for young trees only. Established oaks need little fertilizer.

Notes/Warnings: ⚠️ NEVER prune April–June — oak wilt risk. Native NC tree. 40–60'' mature height.' FROM new_asset;