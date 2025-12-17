# 🇮🇳 Indian Construction Cost Calculator (pSEO Asset)

A production-ready, Programmatic SEO (pSEO) engine designed to generate thousands of hyper-local landing pages for construction cost estimation in India. Built with Next.js 15, Tailwind, and Supabase.

![Calculator Demo](/public/calculator-preview.png)

## 🚀 The Asset Strategy
This is not just a calculator; it's an **Internet Asset** designed for traffic and monetization.

*   **Traffic Engine:** Built for **Programmatic SEO**. It targets long-tail keywords like *"Construction cost in [District]"* for all 700+ districts in India.
*   **Monetization Ready:**
    *   **Lead Capture:** "Get Detailed Quote" modal to capture high-intent Home Construction leads.
    *   **Affiliate Integration:** Placeholders for Home Loans (HDFC/SBI) and Material Purchases (Amazon/IndiaMart).
*   **Authority Building:** "Smart Builder Tips" and "Verified Rates" badges to build trust.
*   **User Value:** Calculates **Total Project Budget** (Land + Construction) with verified local inputs.

## 🛠️ Tech Stack
*   **Framework:** Next.js 15 (App Router)
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS + Shadcn UI
*   **Icons:** Lucide React
*   **Database (Optional):** Supabase (for storing leads/dynamic city data)
*   **Deployment:** Vercel (Recommended)

## ✨ Key Features
1.  **Granular Location Data:** Supports **Andhra Pradesh** (All 26 Districts) with tier-based logic (Tier 1 vs Tier 2 rates).
2.  **Dynamic Cost Engine:** Calculates Material vs. Labor split based on built-up area and quality.
3.  **Land Cost Module:** Optional toggle to include Plot Cost calculations.
4.  **Lead Gen System:** "Coming Soon" styling for future monetization features (Leads/Affiliates).
5.  **SEO Optimized:** Server Side Rendered (SSR) / Static Site Generation (SSG) ready.

## 🏁 Getting Started

### 1. Clone & Install
```bash
git clone https://github.com/yourusername/construction-calculator.git
cd construction-calculator
npm install
```

### 2. Run Locally
```bash
npm run dev
# Open http://localhost:3000/calculator
```

### 3. Build for Production
```bash
npm run build
```

## 📈 Roadmap (Scaling to 5,000 Pages)
1.  **Seed Database:** Populate `src/lib/constants/locations.ts` or Supabase with all Indian States & Districts.
2.  **Enable Dynamic Routes:** Uncomment the dynamic route structure in `src/app/calculator/[state]/[city]/page.tsx`.
3.  **Connect Forms:** Hook the "Get Quote" modal to Zapier/Supabase to collect real leads.

## 📝 License
MIT License. Free to use and modify.
