import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../data/siteContent';

interface MaintenanceEstimatorProps {
  onApplyEstimateToQuote: (summaryText: string, primaryService: string) => void;
}

const BUILDING_TYPES = [
  { id: 'highrise', label: 'High-Rise Condo', factor: 1.0 },
  { id: 'midrise', label: 'Mid-Rise Residential', factor: 0.9 },
  { id: 'townhouse', label: 'Townhouse Complex', factor: 0.85 },
  { id: 'commercial', label: 'Commercial / Mixed-Use', factor: 1.15 },
];

export function MaintenanceEstimator({ onApplyEstimateToQuote }: MaintenanceEstimatorProps) {
  const [buildingType, setBuildingType] = useState(BUILDING_TYPES[0].id);
  const [suiteCount, setSuiteCount] = useState(180);
  const [selectedTrades, setSelectedTrades] = useState<string[]>([
    'fan-coil-maintenance',
    'drain-pan-restoration',
    'vent-duct-cleaning',
  ]);

  const toggleTrade = (id: string) => {
    setSelectedTrades((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id],
    );
  };

  const activeBuilding =
    BUILDING_TYPES.find((b) => b.id === buildingType) ?? BUILDING_TYPES[0];
  const tradeNames = SERVICES.filter((s) => selectedTrades.includes(s.id)).map((s) => s.title);

  // Realistic operational scheduling output for GTA buildings
  const annualTechDays = Math.max(
    2,
    Math.round((suiteCount / 22) * selectedTrades.length * activeBuilding.factor),
  );
  const springFallVisits = selectedTrades.includes('fan-coil-maintenance') ? 2 : 1;
  const recommendedPlan =
    selectedTrades.length >= 4
      ? 'Unified Multi-Trade Building Agreement'
      : 'Targeted Preventative Maintenance Program';

  const handleTransferToQuote = () => {
    const summary = `Building Profile: ${activeBuilding.label} (${suiteCount} suites). Selected Trades: ${tradeNames.join(', ')}. Estimated Annual Schedule: ${annualTechDays} technician-days across ${springFallVisits} seasonal visit cycle(s).`;
    onApplyEstimateToQuote(summary, tradeNames[0] || SERVICES[0].title);
  };

  return (
    <section id="estimator" className="py-14 lg:py-18 bg-[#092248] text-white border-b border-[#061733]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Interactive Inputs */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#7FE0DC] tracking-wide mb-2">
              Property Scope Planner
            </p>
            <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.2rem)] font-bold tracking-tight text-white [text-wrap:balance]">
              Configure Your Annual Building Maintenance Plan
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Select your property profile and required trades to see a realistic scheduling
              baseline, then transfer the specification directly into your written quote request.
            </p>

            {/* Building Type Selector */}
            <div className="mt-6">
              <span className="block text-xs font-medium text-slate-300 mb-2">
                1. Property Classification
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {BUILDING_TYPES.map((type) => {
                  const active = buildingType === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setBuildingType(type.id)}
                      className={`px-3 py-2.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap truncate ${
                        active
                          ? 'bg-[#009C98] border-[#009C98] text-white'
                          : 'bg-[#061733] border-slate-700 text-slate-200 hover:border-slate-500'
                      }`}
                    >
                      {type.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Suite Count Slider */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs mb-2">
                <label htmlFor="suite-range" className="font-medium text-slate-300">
                  2. Total Suites / Units
                </label>
                <span className="font-mono font-semibold text-[#7FE0DC] tabular-nums">
                  {suiteCount} Suites
                </span>
              </div>
              <input
                id="suite-range"
                type="range"
                min={20}
                max={600}
                step={10}
                value={suiteCount}
                onChange={(e) => setSuiteCount(Number(e.target.value))}
                className="w-full accent-[#009C98] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono tabular-nums mt-1">
                <span>20</span>
                <span>150</span>
                <span>300</span>
                <span>450</span>
                <span>600</span>
              </div>
            </div>

            {/* Trade Multi-select */}
            <div className="mt-6">
              <span className="block text-xs font-medium text-slate-300 mb-2">
                3. Trades Included in Scope ({selectedTrades.length} selected)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SERVICES.map((service) => {
                  const checked = selectedTrades.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => toggleTrade(service.id)}
                      aria-pressed={checked}
                      className={`px-3.5 py-2.5 rounded-md border text-left text-xs font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        checked
                          ? 'bg-white/10 border-[#009C98] text-white'
                          : 'bg-[#061733] border-slate-700 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <span className="truncate">{service.title}</span>
                      <span
                        className={`w-4 h-4 rounded-sm flex items-center justify-center shrink-0 ${
                          checked ? 'bg-[#009C98] text-white' : 'border border-slate-500'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" aria-hidden="true" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Operational Output Summary */}
          <div key={`${activeBuilding.id}-${suiteCount}-${selectedTrades.join('-')}`} aria-live="polite" className="estimator-summary-change lg:col-span-5 bg-white text-[#0B192C] rounded-lg p-6 sm:p-7 border border-[#DCE3EA]">
            <div className="text-xs font-semibold text-[#007A77] tracking-wide">
              Recommended Program Summary
            </div>
            <h3 className="mt-1 font-display text-xl font-bold text-[#092248]">
              {recommendedPlan}
            </h3>

            <div className="mt-5 divide-y divide-[#DCE3EA] border-y border-[#DCE3EA]">
              <div className="py-3.5 flex items-center justify-between gap-4 text-sm">
                <span className="text-[#4C5D73]">Property Size</span>
                <span className="font-semibold text-[#092248] tabular-nums">
                  {activeBuilding.label} · {suiteCount} Suites
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4 text-sm">
                <span className="text-[#4C5D73]">Seasonal Maintenance Cycles</span>
                <span className="font-semibold text-[#092248] tabular-nums">
                  {springFallVisits}x / Year
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4 text-sm">
                <span className="text-[#4C5D73]">Estimated On-Site Field Days</span>
                <span className="font-semibold text-[#092248] tabular-nums">
                  ~{annualTechDays} Tech-Days / Year
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4 text-sm">
                <span className="text-[#4C5D73]">Emergency Coverage</span>
                <span className="font-semibold text-[#007A77]">Included 24/7</span>
              </div>
            </div>

            <div className="mt-5">
              <div className="text-xs font-medium text-[#4C5D73] mb-2">
                Included Trade Scopes:
              </div>
              <p className="text-xs text-[#092248] leading-relaxed">
                {tradeNames.join(' · ')}
              </p>
            </div>

            <button
              type="button"
              onClick={handleTransferToQuote}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#007A77] hover:bg-[#092248] rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#092248]"
            >
              <span>Attach Scope to Quote Request</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
