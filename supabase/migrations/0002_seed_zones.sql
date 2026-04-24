-- Rock Bottom Farm — Real Zones (from legacy Google Sheets)

INSERT INTO zones (property_id, name, slug, sort_order, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), 'Front of House', 'front-of-house', 1, 'Main front beds — house entrance and foundation plantings

Notes: Warm season bermuda adjacent

Managed by: Property Owner / Worker

Irrigation: YES – Irrigated');
INSERT INTO zones (property_id, name, slug, sort_order, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), 'Driveway Rock Wall', 'driveway-rock-wall', 2, 'Long rock wall bed along driveway

Managed by: Property Owner / Worker

Irrigation: YES – Irrigated');
INSERT INTO zones (property_id, name, slug, sort_order, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), 'Hill by Driveway', 'hill-by-driveway', 3, 'Hillside planting with Magnolia and 20 Distylium shrubs. Hand water weekly until established.

Managed by: Property Owner / Worker

Irrigation: NO – Rain Only');
INSERT INTO zones (property_id, name, slug, sort_order, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), 'HVAC & Pool Side', 'hvac-pool-side', 4, 'Bed along HVAC unit and pool equipment side of house

Managed by: Property Owner / Worker

Irrigation: YES – Irrigated');
INSERT INTO zones (property_id, name, slug, sort_order, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), 'Pool Area', 'pool-area', 5, 'Beds surrounding the pool — Windmill Palms, Privet hedge, Roses, Loropetalum

Managed by: Property Owner / Worker

Irrigation: YES – Irrigated');
INSERT INTO zones (property_id, name, slug, sort_order, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), 'Side Yard (TifTuf Side)', 'side-yard-tiftuf-side', 6, 'Side yard on TifTuf bermuda side — Gardenias, Hydrangeas, Crapemyrtle, Willow Oaks, Dogwood, Shore Juniper

Notes: TifTuf Bermuda grass side

Managed by: Property Owner / Worker

Irrigation: YES – Irrigated');
INSERT INTO zones (property_id, name, slug, sort_order, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), 'Barn / Apartment', 'barn-apartment', 7, 'Area around barn and apartment building. Firepower Nandina only. Hand water weekly first season.

Managed by: Property Owner / Worker

Irrigation: NO – Rain Only');
INSERT INTO zones (property_id, name, slug, sort_order, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), 'Riding Ring End', 'riding-ring-end', 8, 'Hill end of riding ring facing ditch. Christmas Jewel Holly only. Hand water weekly first season.

Managed by: Property Owner / Worker

Irrigation: NO – Rain Only');
INSERT INTO zones (property_id, name, slug, sort_order, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), 'TifTuf Bermuda Lawn', 'tiftuf-bermuda-lawn', 9, 'Warm season bermuda lawn — one side of house. PROFESSIONALLY MANAGED by Carolina Turf. Do not double-fertilize.

Notes: TifTuf Bermuda — Cynodon dactylon ''TifTuf''

Managed by: Carolina Turf (Professional)

Irrigation: YES – Irrigated');
INSERT INTO zones (property_id, name, slug, sort_order, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), 'Tahoma 31 Bermuda Lawn', 'tahoma-31-bermuda-lawn', 10, 'Warm season bermuda lawn — other side of house. PROFESSIONALLY MANAGED by Carolina Turf. Do not double-fertilize.

Notes: Tahoma 31 Bermuda — Oklahoma State origin. Athletic field grade.

Managed by: Carolina Turf (Professional)

Irrigation: YES – Irrigated');
INSERT INTO zones (property_id, name, slug, sort_order, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), 'Fescue Lawn (House)', 'fescue-lawn-house', 11, 'Cool season fescue around house areas. Opposite fertilizer schedule from bermuda — fertilize in FALL not spring.

Notes: Tall Fescue — Festuca arundinacea

Managed by: Property Owner / Worker

Irrigation: YES – Irrigated');
INSERT INTO zones (property_id, name, slug, sort_order, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), 'Horse Pasture', 'horse-pasture', 12, '9 acres of tall fescue horse fields. Manure applied April 2026. CONFIRM endophyte status with vet if pregnant mares on property.

Notes: Tall Fescue — confirm endophyte-free for horse safety

Managed by: Property Owner / Worker

Irrigation: NO – Rain Only');
INSERT INTO zones (property_id, name, slug, sort_order, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), 'Potted Citrus', 'potted-citrus', 13, 'Lemon and lime trees in pots. Move outdoors mid-April, bring indoors before first frost (mid-Oct). Future greenhouse planned.

Notes: Container citrus — dwarf varieties

Managed by: Property Owner

Irrigation: Manual Watering');

-- One bed asset per zone (so plants can attach via asset_id)
INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, is_problem_spot, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'front-of-house' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'bed', 'Front of House bed', 'unknown', false, 'Main front beds — house entrance and foundation plantings');
INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, is_problem_spot, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'driveway-rock-wall' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'bed', 'Driveway Rock Wall bed', 'unknown', false, 'Long rock wall bed along driveway');
INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, is_problem_spot, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'hill-by-driveway' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'bed', 'Hill by Driveway bed', 'unknown', false, 'Hillside planting with Magnolia and 20 Distylium shrubs. Hand water weekly until established.');
INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, is_problem_spot, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'hvac-pool-side' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'bed', 'HVAC & Pool Side bed', 'unknown', false, 'Bed along HVAC unit and pool equipment side of house');
INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, is_problem_spot, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'pool-area' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'bed', 'Pool Area bed', 'unknown', false, 'Beds surrounding the pool — Windmill Palms, Privet hedge, Roses, Loropetalum');
INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, is_problem_spot, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'side-yard-tiftuf-side' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'bed', 'Side Yard (TifTuf Side) bed', 'unknown', false, 'Side yard on TifTuf bermuda side — Gardenias, Hydrangeas, Crapemyrtle, Willow Oaks, Dogwood, Shore Juniper');
INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, is_problem_spot, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'barn-apartment' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'bed', 'Barn / Apartment bed', 'unknown', false, 'Area around barn and apartment building. Firepower Nandina only. Hand water weekly first season.');
INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, is_problem_spot, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'riding-ring-end' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'bed', 'Riding Ring End bed', 'unknown', false, 'Hill end of riding ring facing ditch. Christmas Jewel Holly only. Hand water weekly first season.');
INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, is_problem_spot, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'tiftuf-bermuda-lawn' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'bed', 'TifTuf Bermuda Lawn bed', 'unknown', true, 'Warm season bermuda lawn — one side of house. PROFESSIONALLY MANAGED by Carolina Turf. Do not double-fertilize.');
INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, is_problem_spot, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'tahoma-31-bermuda-lawn' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'bed', 'Tahoma 31 Bermuda Lawn bed', 'unknown', true, 'Warm season bermuda lawn — other side of house. PROFESSIONALLY MANAGED by Carolina Turf. Do not double-fertilize.');
INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, is_problem_spot, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'fescue-lawn-house' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'bed', 'Fescue Lawn (House) bed', 'unknown', false, 'Cool season fescue around house areas. Opposite fertilizer schedule from bermuda — fertilize in FALL not spring.');
INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, is_problem_spot, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'horse-pasture' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'bed', 'Horse Pasture bed', 'unknown', true, '9 acres of tall fescue horse fields. Manure applied April 2026. CONFIRM endophyte status with vet if pregnant mares on property.');
INSERT INTO assets (property_id, zone_id, asset_type, name, condition_status, is_problem_spot, description) VALUES ((SELECT id FROM properties WHERE slug = 'rock-bottom-farm'), (SELECT id FROM zones WHERE slug = 'potted-citrus' AND property_id = (SELECT id FROM properties WHERE slug = 'rock-bottom-farm')), 'bed', 'Potted Citrus bed', 'unknown', false, 'Lemon and lime trees in pots. Move outdoors mid-April, bring indoors before first frost (mid-Oct). Future greenhouse planned.');