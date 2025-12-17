
"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { CityTier, QualityType, REGIONAL_MATERIAL_COSTS } from "@/lib/constants/calculator";
import { calculateConstructionCost, CostBreakdown } from "@/lib/calculator-logic";
import { INDIAN_LOCATIONS, COST_SAVING_TIPS } from "@/lib/constants/locations";
import { Lightbulb, LandPlot, PhoneCall, CheckCircle2 } from "lucide-react";

export function CostEstimator() {
    const [area, setArea] = useState<number>(1000);
    const [floors, setFloors] = useState<number>(1);
    const [quality, setQuality] = useState<QualityType>("standard");

    // Land Cost Estimates
    const [includeLand, setIncludeLand] = useState<boolean>(false);
    const [plotArea, setPlotArea] = useState<number>(1200);
    const [landPrice, setLandPrice] = useState<number>(2000);

    // Location State
    const [selectedState, setSelectedState] = useState<string>(INDIAN_LOCATIONS[0].name);
    const [selectedDistrict, setSelectedDistrict] = useState<string>(INDIAN_LOCATIONS[0].districts[0].name);

    // Derived Tier Logic
    const currentTier = useMemo(() => {
        const stateData = INDIAN_LOCATIONS.find(s => s.name === selectedState);
        const districtData = stateData?.districts.find(d => d.name === selectedDistrict);

        // Logic: Metros are Tier 1 override
        if (["Bangalore Urban", "Mumbai City", "Chennai", "Delhi", "Hyderabad"].includes(selectedDistrict)) {
            return "tier_1";
        }
        return districtData?.tier || "tier_2";
    }, [selectedState, selectedDistrict]);

    const constructionResults: CostBreakdown = useMemo(() => {
        return calculateConstructionCost({ area, floors, tier: currentTier as CityTier, quality });
    }, [area, floors, currentTier, quality]);

    const landCost = useMemo(() => {
        return includeLand ? plotArea * landPrice : 0;
    }, [includeLand, plotArea, landPrice]);

    const totalProjectCost = constructionResults.total + landCost;

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const activeDistricts = useMemo(() => {
        return INDIAN_LOCATIONS.find(s => s.name === selectedState)?.districts || [];
    }, [selectedState]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Input Section */}
            <Card className="lg:col-span-1 border-2 shadow-sm h-fit">
                <CardHeader>
                    <CardTitle>Project Details</CardTitle>
                    <CardDescription>Select location for accurate local rates.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">

                    {/* Location Selectors */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                            <Label>State</Label>
                            <Select value={selectedState} onValueChange={(v) => { setSelectedState(v); setSelectedDistrict(INDIAN_LOCATIONS.find(s => s.name === v)?.districts[0].name || ""); }}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {INDIAN_LOCATIONS.map(state => (
                                        <SelectItem key={state.name} value={state.name}>{state.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>District</Label>
                            <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {activeDistricts.map(dist => (
                                        <SelectItem key={dist.name} value={dist.name}>{dist.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="include-land" className="text-base">Include Land Cost?</Label>
                            <Switch id="include-land" checked={includeLand} onCheckedChange={setIncludeLand} />
                        </div>

                        {includeLand && (
                            <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100 animate-in fade-in slide-in-from-top-2">
                                <div className="space-y-2">
                                    <Label className="text-xs">Plot Area (Sq.ft)</Label>
                                    <Input type="number" value={plotArea} onChange={(e) => setPlotArea(Number(e.target.value))} />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs">Price / Sq.ft (₹)</Label>
                                    <Input type="number" value={landPrice} onChange={(e) => setLandPrice(Number(e.target.value))} />
                                </div>
                                <div className="col-span-2 text-right text-xs text-muted-foreground">
                                    Land Cost: <strong>{formatCurrency(plotArea * landPrice)}</strong>
                                </div>
                            </div>
                        )}
                    </div>

                    <Separator />

                    <div className="space-y-2">
                        <Label htmlFor="area">Built-up Area (Sq. ft)</Label>
                        <Input
                            id="area"
                            type="number"
                            min={100}
                            max={plotArea * floors} // Basic constraint
                            value={area}
                            onChange={(e) => setArea(Number(e.target.value))}
                        />
                        <Slider
                            defaultValue={[area]}
                            max={5000}
                            step={50}
                            onValueChange={(vals) => setArea(vals[0])}
                            className="py-2"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="floors">Number of Floors</Label>
                        <Select value={String(floors)} onValueChange={(v) => setFloors(Number(v))}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="1">Ground Floor (G)</SelectItem>
                                <SelectItem value="2">G + 1 Floor</SelectItem>
                                <SelectItem value="3">G + 2 Floors</SelectItem>
                                <SelectItem value="4">G + 3 Floors</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="quality">Quality</Label>
                        <Select value={quality} onValueChange={(v) => setQuality(v as QualityType)}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="basic">Basic (Economy)</SelectItem>
                                <SelectItem value="standard">Standard (Value)</SelectItem>
                                <SelectItem value="premium">Premium (Luxury)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Output Section */}
            <div className="lg:col-span-2 space-y-6">
                <Card className="bg-slate-50 border-slate-200">
                    <CardHeader>
                        <CardTitle>Total Project Budget Estimate</CardTitle>
                        <CardDescription>
                            For a <strong>{area} sq.ft</strong> home in <strong>{selectedDistrict}, {selectedState}</strong>
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">

                        {/* Main Big Number */}
                        <div className="text-center py-6 bg-white rounded-xl shadow-sm border border-slate-100">
                            <div className="text-sm text-muted-foreground uppercase tracking-wide font-semibold mb-1">
                                {includeLand ? "Total Project Cost (Land + Construction)" : "Estimated Construction Cost"}
                            </div>
                            <div className="text-4xl lg:text-6xl font-extrabold text-blue-600">
                                {formatCurrency(totalProjectCost)}
                            </div>
                        </div>

                        {/* Project Breakdown Graph */}
                        {includeLand && (
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-100">
                                    <div className="flex items-center gap-2 mb-1">
                                        <LandPlot className="w-4 h-4 text-emerald-600" />
                                        <div className="text-sm text-emerald-800 font-medium">Land Cost</div>
                                    </div>
                                    <div className="text-xl font-bold text-slate-800">{formatCurrency(landCost)}</div>
                                    <div className="text-xs text-slate-500 mt-1">{(landCost / totalProjectCost * 100).toFixed(0)}% of budget</div>
                                </div>
                                <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Lightbulb className="w-4 h-4 text-blue-600" /> {/* Just an icon */}
                                        <div className="text-sm text-blue-800 font-medium">Construction</div>
                                    </div>
                                    <div className="text-xl font-bold text-slate-800">{formatCurrency(constructionResults.total)}</div>
                                    <div className="text-xs text-slate-500 mt-1">{(constructionResults.total / totalProjectCost * 100).toFixed(0)}% of budget</div>
                                </div>
                            </div>
                        )}


                        {/* Disclaimer Alert */}
                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-900">
                            <div className="font-semibold flex items-center gap-2 mb-1">
                                <span className="text-xl">⚠️</span> Important Note
                            </div>
                            <p className="opacity-90 leading-relaxed">
                                This is an <strong>approximate estimation</strong> based on current market averages for {selectedDistrict}.
                                Actual costs may vary by <strong>10-15%</strong> depending on:
                            </p>
                            <ul className="list-disc list-inside mt-2 space-y-1 opacity-80 text-xs">
                                <li>Soil conditions (Foundation cost differences)</li>
                                <li>Specific brand choices (e.g., Italian Marble vs Tiles)</li>
                                <li>Design complexity (elevations, architectural features)</li>
                                <li>Labor availability in your specific locality</li>
                            </ul>
                        </div>

                        {/* Feature Coming Soon: Lead Connection */}
                        <div className="bg-gradient-to-r from-slate-100 to-white border border-slate-200 rounded-xl p-6 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] uppercase font-bold px-3 py-1 rounded-bl-lg tracking-wider">
                                Coming Soon
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center relative z-10">
                                <div className="bg-blue-100 p-3 rounded-full shrink-0">
                                    <PhoneCall className="w-6 h-6 text-blue-600" />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="font-bold text-slate-800 text-lg">Get Verified Contractor Quotes</h3>
                                    <p className="text-sm text-slate-500 leading-relaxed max-w-lg">
                                        We are building a network of <strong>top-rated local contractors</strong> in {selectedDistrict}.
                                        Soon, you will be able to request <strong>exact, itemized quotes</strong> and free site visits directly from this calculator.
                                    </p>
                                </div>
                                <Button disabled className="sm:ml-auto w-full sm:w-auto bg-slate-200 text-slate-400 cursor-not-allowed hover:bg-slate-200 shrink-0">
                                    Request Quote
                                </Button>
                            </div>
                        </div>

                        {/* Finance & Loans Affiliate Block (Coming Soon) */}
                        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm relative overflow-hidden group">
                            <div className="absolute top-0 right-0 bg-slate-500 text-white text-[9px] uppercase font-bold px-2 py-1 rounded-bl-md tracking-wider">
                                Coming Soon
                            </div>
                            <div className="flex items-start justify-between gap-4 opacity-75">
                                <div>
                                    <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                                        <span className="text-xl">🏦</span> Finance Your Dream Home
                                    </h3>
                                    <p className="text-sm text-slate-500 mt-1">
                                        Get home loans starting at <strong>8.50% p.a.</strong> from top banks like HDFC, SBI, and ICICI.
                                    </p>
                                </div>
                                <Button disabled variant="outline" className="border-slate-200 text-slate-400 cursor-not-allowed shrink-0">
                                    Check Eligibility
                                </Button>
                            </div>
                        </div>

                        <Separator />

                        {/* Construction Breakdown */}
                        <h4 className="font-semibold text-slate-800">Material Cost Breakdown</h4>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-white rounded-lg border">
                                <div className="text-sm text-slate-500">Material Cost</div>
                                <div className="text-xl font-bold text-slate-800">{formatCurrency(constructionResults.material)}</div>
                                <div className="h-2 w-full bg-slate-100 rounded-full mt-2 overflow-hidden">
                                    <div className="h-full bg-indigo-500" style={{ width: `${(constructionResults.material / constructionResults.total) * 100}%` }}></div>
                                </div>
                            </div>
                            <div className="p-4 bg-white rounded-lg border">
                                <div className="text-sm text-slate-500">Labor Cost</div>
                                <div className="text-xl font-bold text-slate-800">{formatCurrency(constructionResults.labor)}</div>
                                <div className="h-2 w-full bg-slate-100 rounded-full mt-2 overflow-hidden">
                                    <div className="h-full bg-emerald-500" style={{ width: `${(constructionResults.labor / constructionResults.total) * 100}%` }}></div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="space-y-3 mt-4">
                                <CostRow label="Cement" value={constructionResults.components.cement} linkText="Store Opening Soon" />
                                <CostRow label="Steel" value={constructionResults.components.steel} linkText="Suppliers Coming Soon" />
                                <CostRow label="Bricks" value={constructionResults.components.bricks} />
                                <CostRow label="Sand & Aggregate" value={constructionResults.components.aggregate + constructionResults.components.sand} />
                                <CostRow label="Flooring & Paint" value={constructionResults.components.flooring + constructionResults.components.painting} linkText="Store Opening Soon" />
                                <CostRow label="Others (Door/Win/Elec)" value={constructionResults.components.other} linkText="Store Opening Soon" />
                            </div>
                        </div>
                    </CardContent>

                    <CardFooter className="flex flex-col items-start gap-2 text-xs text-slate-400">
                        <div className="flex items-center gap-2">
                            <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-medium text-[10px] uppercase tracking-wider">
                                Rates Verified
                            </span>
                            <span>
                                Last updated: {new Date(REGIONAL_MATERIAL_COSTS.default.lastUpdated).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
                            </span>
                        </div>
                    </CardFooter>
                </Card>

                {/* Smart Tips Section */}
                <Card className="border-amber-200 bg-amber-50">
                    <CardHeader className="pb-3">
                        <div className="flex items-center gap-2">
                            <Lightbulb className="w-5 h-5 text-amber-600" />
                            <CardTitle className="text-lg text-amber-900">Smart Builder Tips: Reduce Cost, Keep Quality</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {COST_SAVING_TIPS.map((tip, i) => (
                                <div key={i} className="bg-white p-3 rounded-md border border-amber-100 shadow-sm">
                                    <h5 className="font-semibold text-amber-950 text-sm mb-1">{tip.title}</h5>
                                    <p className="text-xs text-slate-600 leading-relaxed">{tip.desc}</p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function CostRow({ label, value, link, linkText }: { label: string; value: number; link?: string; linkText?: string }) {
    const formatter = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    });

    return (
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-sm border-b border-dashed border-slate-200 pb-2 last:border-0 gap-1 sm:gap-0">
            <span className="text-slate-600 font-medium">{label}</span>
            <div className="flex items-center gap-3">
                {linkText && !link && (
                    <span className="text-[10px] text-slate-400 font-medium bg-slate-50 px-2 py-0.5 rounded-full border border-slate-100">
                        {linkText}
                    </span>
                )}
                {link && (
                    <a href={link} target="_blank" rel="noopener noreferrer" className="text-[10px] text-blue-600 hover:text-blue-800 underline decoration-blue-300 underline-offset-2">
                        {linkText} ↗
                    </a>
                )}
                <span className="font-bold text-slate-900">{formatter.format(value)}</span>
            </div>
        </div>
    );
}
