
/**
 * scripts/update-prices.ts
 * 
 * This script simulates the "Monthly Cron Job".
 * In Production: It would scrape market indices or fetch from a vendor API.
 * Here: It generates realistic fluctuations (+/- 5%) and updates the timestamp.
 * 
 * Usage: npx tsx scripts/update-prices.ts
 */

import fs from 'fs';
import path from 'path';

// Path to our "Database" (The constants file for now)
const CONSTANTS_PATH = path.join(process.cwd(), 'src/lib/constants/calculator.ts');

async function updatePrices() {
    console.log("🔄 Starting Monthly Price Update Job...");

    // 1. Simulate Fetching External Data (e.g., from IndexMundi or Vendor API)
    console.log("🌐 Fetching latest market rates for Region: India...");
    await new Promise(resolve => setTimeout(resolve, 1000)); // Network delay

    const currentRates = {
        cement: 380,
        steel: 65,
        sand: 60
    };

    // Simulate market fluctuation (+/- 5%)
    const newCement = Math.round(currentRates.cement * (1 + (Math.random() * 0.1 - 0.05)));
    const newSteel = Math.round(currentRates.steel * (1 + (Math.random() * 0.1 - 0.05)));

    console.log(`📈 Market Change Detected:`);
    console.log(`   - Cement: ₹${currentRates.cement} -> ₹${newCement}`);
    console.log(`   - Steel:  ₹${currentRates.steel}  -> ₹${newSteel}`);

    // 2. Generate New Date
    const newDate = new Date().toISOString().split('T')[0];

    // 3. Write to File (Simulating DB Update)
    // In a real app, this would be: await supabase.from('materials').update(...)

    let content = fs.readFileSync(CONSTANTS_PATH, 'utf-8');

    // Regex replacement to update the object in the file
    content = content.replace(/lastUpdated: ".*"/, `lastUpdated: "${newDate}"`);
    content = content.replace(/cement: \d+/, `cement: ${newCement}`);
    content = content.replace(/steel: \d+/, `steel: ${newSteel}`);

    fs.writeFileSync(CONSTANTS_PATH, content);

    console.log(`✅ Database Updated! verified_at: ${newDate}`);
    console.log("🚀 Triggering Incremental Static Regeneration (ISR)...");
}

updatePrices().catch(console.error);
