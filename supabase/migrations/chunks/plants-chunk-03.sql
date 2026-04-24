WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'hvac-pool-side' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Cinnamon Girl Distylium', 'good', 'Watering: Irrigation zone — drought tolerant once established.

Fertilizer: 10-10-10 slow-release spring only.

Notes/Warnings: Good HVAC screening plant. Low maintenance.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Cinnamon Girl Distylium', 'Distylium ''PIIDIST-V''', 6, 'YES', 'Watering: Irrigation zone — drought tolerant once established.

Fertilizer: 10-10-10 slow-release spring only.

Notes/Warnings: Good HVAC screening plant. Low maintenance.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'hvac-pool-side' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Limelight Hydrangea (Tree Form)', 'good', 'Watering: Irrigation zone — supplement in dry spells.

Fertilizer: Espoma Rose-tone in spring.

Notes/Warnings: Tree form — maintain single trunk. Remove suckers at base. Prune tips 1/3 in late winter.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Limelight Hydrangea (Tree Form)', 'Hydrangea paniculata ''Limelight''', 1, 'YES', 'Watering: Irrigation zone — supplement in dry spells.

Fertilizer: Espoma Rose-tone in spring.

Notes/Warnings: Tree form — maintain single trunk. Remove suckers at base. Prune tips 1/3 in late winter.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'hvac-pool-side' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Jazz Hands Variegated Loropetalum', 'good', 'Watering: Irrigation zone — weekly first year.

Fertilizer: Holly-tone acidic fertilizer spring only.

Notes/Warnings: Variegated cream/pink/burgundy foliage. Acidic soil required. NEVER prune in winter.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Jazz Hands Variegated Loropetalum', 'Loropetalum chinense ''Irodori''', 4, 'YES', 'Watering: Irrigation zone — weekly first year.

Fertilizer: Holly-tone acidic fertilizer spring only.

Notes/Warnings: Variegated cream/pink/burgundy foliage. Acidic soil required. NEVER prune in winter.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'hvac-pool-side' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Ruby Loropetalum', 'good', 'Watering: Irrigation zone — weekly first year.

Fertilizer: Holly-tone acidic fertilizer spring only. Never 13-13-13.

Notes/Warnings: Deep ruby-red foliage, pink fringe flowers spring. Acidic soil required.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Ruby Loropetalum', 'Loropetalum chinensis v. r. ''Ruby''', 5, 'YES', 'Watering: Irrigation zone — weekly first year.

Fertilizer: Holly-tone acidic fertilizer spring only. Never 13-13-13.

Notes/Warnings: Deep ruby-red foliage, pink fringe flowers spring. Acidic soil required.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'hvac-pool-side' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Fragrant Tea Olive', 'good', 'Watering: Irrigation zone — weekly first 2 years.

Fertilizer: 10-10-10 balanced slow-release spring only.

Notes/Warnings: ⭐ Incredibly fragrant white flowers Sept–Nov and spring. Evergreen. Deer resistant.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Fragrant Tea Olive', 'Osmanthus fragrans', 7, 'YES', 'Watering: Irrigation zone — weekly first 2 years.

Fertilizer: 10-10-10 balanced slow-release spring only.

Notes/Warnings: ⭐ Incredibly fragrant white flowers Sept–Nov and spring. Evergreen. Deer resistant.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'hvac-pool-side' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Double Knock Out Rose', 'good', 'Watering: Irrigation zone — morning watering only. Wet foliage = disease.

Fertilizer: Espoma Rose-tone spring, midsummer, and light late summer.

Notes/Warnings: ⚠️ NEVER prune in fall/winter — hollow stems allow cold damage. Self-cleaning — no deadheading.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Double Knock Out Rose', 'Rosa ''Radtko''', 3, 'YES', 'Watering: Irrigation zone — morning watering only. Wet foliage = disease.

Fertilizer: Espoma Rose-tone spring, midsummer, and light late summer.

Notes/Warnings: ⚠️ NEVER prune in fall/winter — hollow stems allow cold damage. Self-cleaning — no deadheading.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'pool-area' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Limelight Hydrangea', 'good', 'Watering: Irrigation zone — supplement in dry spells.

Fertilizer: Espoma Rose-tone in spring.

Notes/Warnings: Part shade around pool is fine. Lime green → white → pink blooms July–Oct.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Limelight Hydrangea', 'Hydrangea paniculata ''Limelight''', 2, 'YES', 'Watering: Irrigation zone — supplement in dry spells.

Fertilizer: Espoma Rose-tone in spring.

Notes/Warnings: Part shade around pool is fine. Lime green → white → pink blooms July–Oct.' FROM new_asset;

WITH new_asset AS (
  INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, description)
  VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'pool-area' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'plant', 'Sunshine Privet', 'good', 'Watering: Irrigation zone — drought tolerant once established.

Fertilizer: 10-10-10 balanced slow-release spring. Optional late summer feeding.

Notes/Warnings: Golden-yellow hedge — more sun = brighter yellow. Sterile/non-invasive. Full sun for best color.')
  RETURNING id
)
INSERT INTO plants (asset_id, common_name, scientific_name, quantity, irrigation_status, care_notes)
SELECT id, 'Sunshine Privet', 'Ligustrum sinense ''Sunshine''', 24, 'YES', 'Watering: Irrigation zone — drought tolerant once established.

Fertilizer: 10-10-10 balanced slow-release spring. Optional late summer feeding.

Notes/Warnings: Golden-yellow hedge — more sun = brighter yellow. Sterile/non-invasive. Full sun for best color.' FROM new_asset;