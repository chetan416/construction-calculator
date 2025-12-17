
import { CostEstimator } from "@/components/calculator/CostEstimator";

export const metadata = {
    title: "House Construction Cost Calculator India (2025) | Free Estimator",
    description: "Calculate your home construction cost in India. Get accurate material and labor cost estimates for Bangalore, Hyderabad, and other cities.",
};

export default function CalculatorPage() {
    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
                        Construction Cost <span className="text-blue-600">Estimator</span>
                    </h1>
                    <p className="mt-5 max-w-xl mx-auto text-xl text-slate-500">
                        Plan your dream home budget with our 2025 accurate pricing engine.
                        Updated for current material rates and labor charges.
                    </p>
                </div>

                <CostEstimator />

                <div className="mt-16 prose prose-blue mx-auto text-slate-500">
                    <h3>How this calculator works</h3>
                    <p>
                        We use the latest 2025 market rates for Cement, Steel, and Labor across India's varied city tiers.
                        The "Base Rate + Regional Multiplier" algorithm ensures that you get a realistic estimate whether you are building in a Metro (Tier-1) or a smaller Town (Tier-3).
                    </p>
                </div>
            </div>
        </div>
    );
}
