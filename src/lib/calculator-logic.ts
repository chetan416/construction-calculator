
import {
    CITY_TIER_RATES,
    CityTier,
    MATERIAL_CONSUMPTION,
    QualityType,
    QUALITY_MULTIPLIERS,
    REGIONAL_MATERIAL_COSTS,
} from './constants/calculator';

interface CalculationInput {
    area: number;
    floors: number;
    tier: CityTier;
    quality: QualityType;
}

export interface CostBreakdown {
    total: number;
    material: number;
    labor: number;
    components: {
        cement: number;
        steel: number;
        sand: number;
        aggregate: number;
        bricks: number;
        flooring: number;
        painting: number;
        other: number; // Doors, Windows, Electrical, Plumbing, Sanitary
    };
}

export function calculateConstructionCost(input: CalculationInput): CostBreakdown {
    const { area, floors, tier, quality } = input;

    // 1. Determine Base Rates
    const laborRate = CITY_TIER_RATES[tier];
    const materialRates = REGIONAL_MATERIAL_COSTS.default; // Future: Use regional overrides
    const qualityMultiplier = QUALITY_MULTIPLIERS[quality];

    // 2. Calculate Material Costs (Base)
    const costCement = area * MATERIAL_CONSUMPTION.cement * materialRates.cement;
    const costSteel = area * MATERIAL_CONSUMPTION.steel * materialRates.steel;
    const costSand = area * MATERIAL_CONSUMPTION.sand * materialRates.sand;
    const costAggregate = area * MATERIAL_CONSUMPTION.aggregate * materialRates.aggregate;
    const costBricks = area * MATERIAL_CONSUMPTION.bricks * materialRates.bricks;
    const costFlooring = area * MATERIAL_CONSUMPTION.flooring * materialRates.flooring;
    const costPainting = area * MATERIAL_CONSUMPTION.painting * materialRates.painting;

    // Other components (Approximated for this version, can be granularized)
    const costWindows = area * 0.05 * materialRates.windows; // Approx 5% area opening
    const costDoors = area * 0.03 * materialRates.doors;
    const costElectrical = area * materialRates.electrical;
    const costPlumbing = area * materialRates.plumbing;
    const costSanitary = area * materialRates.sanitary;

    const baseMaterialTotal =
        costCement +
        costSteel +
        costSand +
        costAggregate +
        costBricks +
        costFlooring +
        costPainting +
        costWindows +
        costDoors +
        costElectrical +
        costPlumbing +
        costSanitary;

    // 3. Calculate Labor Cost
    // Add 5% labor cost per additional floor for lifting/complexity
    const laborFloorMultiplier = 1 + (floors - 1) * 0.05;
    const baseLaborTotal = area * laborRate * laborFloorMultiplier;

    // 4. Apply Quality Multiplier
    // Quality mainly affects Material finishes (Flooring, Paint, Fixtures), less so Labor/Structure.
    // Ideally split, but for this estimator, applying to Total Material + 20% of Labor is a good heuristic?
    // Or just Total * Multiplier (Simpler)?
    // Let's stick to Phase 2 Logic: Total * Multiplier

    const finalMaterialTotal = baseMaterialTotal * qualityMultiplier;
    const finalLaborTotal = baseLaborTotal * qualityMultiplier; // Keeping it simple: Higher quality needs better skilled labor.

    return {
        total: Math.round(finalMaterialTotal + finalLaborTotal),
        material: Math.round(finalMaterialTotal),
        labor: Math.round(finalLaborTotal),
        components: {
            cement: Math.round(costCement * qualityMultiplier),
            steel: Math.round(costSteel * qualityMultiplier),
            sand: Math.round(costSand * qualityMultiplier),
            aggregate: Math.round(costAggregate * qualityMultiplier),
            bricks: Math.round(costBricks * qualityMultiplier),
            flooring: Math.round(costFlooring * qualityMultiplier),
            painting: Math.round(costPainting * qualityMultiplier),
            other: Math.round(
                (costWindows + costDoors + costElectrical + costPlumbing + costSanitary) * qualityMultiplier
            ),
        },
    };
}
