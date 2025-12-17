
export interface District {
    name: string;
    tier: 'tier_2' | 'tier_3';
    factor_override?: number; // Optional: +/- % cost variance
}

export interface State {
    name: string;
    districts: District[];
}

// Sample Data - In production this comes from Supabase `locations` table
export const INDIAN_LOCATIONS: State[] = [
    {
        name: "Karnataka",
        districts: [
            { name: "Bangalore Urban", tier: "tier_2" }, // Actually Tier 1, handled by logic
            { name: "Mysore", tier: "tier_2" },
            { name: "Mandya", tier: "tier_3" },
            { name: "Hassan", tier: "tier_3" },
            { name: "Tumkur", tier: "tier_3" },
            { name: "Hubli-Dharwad", tier: "tier_2" },
        ]
    },
    {
        name: "Telangana",
        districts: [
            { name: "Hyderabad", tier: "tier_2" },
            { name: "Warangal", tier: "tier_2" },
            { name: "Karimnagar", tier: "tier_3" },
            { name: "Khammam", tier: "tier_3" },
            { name: "Nalgonda", tier: "tier_3" },
        ]
    },
    {
        name: "Maharashtra",
        districts: [
            { name: "Mumbai City", tier: "tier_2" },
            { name: "Pune", tier: "tier_2" },
            { name: "Nagpur", tier: "tier_2" },
            { name: "Nashik", tier: "tier_2" },
            { name: "Aurangabad", tier: "tier_2" },
            { name: "Satara", tier: "tier_3" },
        ]
    },
    {
        name: "Andhra Pradesh",
        districts: [
            { name: "Visakhapatnam", tier: "tier_2" },
            { name: "NTR (Vijayawada)", tier: "tier_2" },
            { name: "Guntur", tier: "tier_2" },
            { name: "SPSR Nellore", tier: "tier_2" },
            { name: "Kurnool", tier: "tier_2" },
            { name: "Kakinada", tier: "tier_2" },
            { name: "Tirupati", tier: "tier_2" },
            { name: "East Godavari", tier: "tier_2" },
            { name: "YSR Kadapa", tier: "tier_2" },
            { name: "Ananthapuramu", tier: "tier_2" },
            { name: "Srikakulam", tier: "tier_3" },
            { name: "Vizianagaram", tier: "tier_3" },
            { name: "Parvathipuram Manyam", tier: "tier_3" },
            { name: "Alluri Sitharama Raju", tier: "tier_3" },
            { name: "Anakapalli", tier: "tier_3" },
            { name: "Dr. B.R. Ambedkar Konaseema", tier: "tier_3" },
            { name: "West Godavari", tier: "tier_3" },
            { name: "Eluru", tier: "tier_3" },
            { name: "Krishna", tier: "tier_3" },
            { name: "Palnadu", tier: "tier_3" },
            { name: "Bapatla", tier: "tier_3" },
            { name: "Prakasam", tier: "tier_3" },
            { name: "Nandyal", tier: "tier_3" },
            { name: "Sri Sathya Sai", tier: "tier_3" },
            { name: "Annamayya", tier: "tier_3" },
            { name: "Chittoor", tier: "tier_3" },
        ]
    },
    {
        name: "Tamil Nadu",
        districts: [
            { name: "Chennai", tier: "tier_2" },
            { name: "Coimbatore", tier: "tier_2" },
            { name: "Madurai", tier: "tier_2" },
            { name: "Salem", tier: "tier_3" },
            { name: "Erode", tier: "tier_3" },
        ]
    }
];

export const COST_SAVING_TIPS = [
    {
        title: "Use PPC Cement for Brickwork",
        desc: "Use OPC (Grade 53) only for structural columns/roofs. Use PPC for walls/plastering to save ~15%.",
        impact: "High"
    },
    {
        title: "Fly Ash Bricks vs Red Bricks",
        desc: "Fly ash bricks are uniform, require less mortar, and are 20-30% cheaper than local red bricks in many districts.",
        impact: "Medium"
    },
    {
        title: "Minimize Wall Partitions",
        desc: "Open floor plans use fewer bricks and less plastering/painting. Design smart.",
        impact: "Medium"
    },
    {
        title: "Local Material Sourcing",
        desc: "Transport is 10% of material cost. Buy sand/aggregate from within your district.",
        impact: "High"
    }
];
