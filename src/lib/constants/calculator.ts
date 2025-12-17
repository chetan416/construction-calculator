
export type CityTier = 'tier_1' | 'tier_2' | 'tier_3';
export type QualityType = 'basic' | 'standard' | 'premium';

export interface MaterialRates {
    cement: number; // per bag
    steel: number; // per kg
    sand: number; // per cft
    aggregate: number; // per cft
    bricks: number; // per piece
    flooring: number; // per sqft
    painting: number; // per sqft
    windows: number; // per sqft
    doors: number; // per sqft
    electrical: number; // per sqft
    plumbing: number; // per sqft
    sanitary: number; // per sqft
}

// Base consumption per sq ft of built-up area
export const MATERIAL_CONSUMPTION = {
    cement: 0.45,
    steel: 4.0, // kg
    aggregate: 1.35, // cft
    sand: 1.8, // cft
    bricks: 8, // pieces (Red brick standard)
    flooring: 1.0, // sqft
    painting: 1.8, // sqft (Wall area factor simplified)
    windows: 0.03, // Factor
    doors: 0.03, // Factor
    electrical: 1, // unit
    plumbing: 1, // unit
    sanitary: 1, // unit
};

export const CITY_TIER_RATES: Record<CityTier, number> = {
    tier_1: 450, // Labor rate/sqft
    tier_2: 350,
    tier_3: 280,
};

export const QUALITY_MULTIPLIERS: Record<QualityType, number> = {
    basic: 1.0,
    standard: 1.15,
    premium: 1.40,
};

// Regional Material Cost Estimates (Averages)
export const REGIONAL_MATERIAL_COSTS = {
    default: {
        lastUpdated: "2025-12-15", // Manual override for now
        cement: 380,
        steel: 65,
        sand: 60,
        aggregate: 45,
        bricks: 8,
        flooring: 60, // Basic vitrified
        painting: 18, // Tractor emulsion
        windows: 400, // Aluminum sliding
        doors: 300, // Flush door
        electrical: 120, // Wiring + points
        plumbing: 100, // Internal piping
        sanitary: 40, // Basic fittings
    }
};
