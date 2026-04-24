-- Rock Bottom Farm — Real Plants (40 entries)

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
