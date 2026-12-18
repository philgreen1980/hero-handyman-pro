/**
 * PricingCharts.tsx
 * Three Recharts-based visuals for the Handyman Pricing Hub page.
 *
 * 1. PriceRangeChart      — horizontal bar chart showing low/high ranges per service
 * 2. StandardVsComplexChart — grouped vertical bar chart: standard vs complex cost
 */

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";

/* ─────────────────────────────────────────────
   1. PRICE RANGE COMPARISON CHART
   Horizontal "floating" bar showing low → high
   ───────────────────────────────────────────── */

const rangeData = [
  { service: "Drywall Patch", low: 300, high: 750 },
  { service: "Deck Repair", low: 800, high: 4500 },
  { service: "Small Door Repair", low: 300, high: 450 },
  { service: "Fence Repair", low: 650, high: 1800 },
  { service: "Exterior Door", low: 1450, high: 3500 },
  { service: "Exterior Trim/Rot", low: 400, high: 1300 },
  { service: "Ceiling Repair", low: 1100, high: 3500 },
];

// Recharts doesn't natively support floating bars, so we encode as [low, high]
const rangeChartData = rangeData.map((d) => ({
  service: d.service,
  range: [d.low, d.high] as [number, number],
  low: d.low,
  high: d.high,
}));

interface RangeTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: { service: string; low: number; high: number } }>;
}

function RangeTooltip({ active, payload }: RangeTooltipProps) {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg px-4 py-3 text-sm">
        <p className="font-semibold text-gray-800 mb-1">{d.service}</p>
        <p className="text-teal-700">
          ${d.low.toLocaleString()} – ${d.high.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
}

export function PriceRangeChart() {
  return (
    <div className="w-full">
      <h3 className="text-base font-semibold text-gray-700 mb-1 text-center">
        Price Range by Service — St. Louis &amp; Metro East (2026)
      </h3>
      <p className="text-xs text-gray-400 text-center mb-4">
        Hover a bar to see the exact range. Prices vary based on project complexity.
      </p>
      <ResponsiveContainer width="100%" height={340}>
        <BarChart
          layout="vertical"
          data={rangeChartData}
          margin={{ top: 4, right: 60, left: 4, bottom: 4 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
          <XAxis
            type="number"
            domain={[0, 5000]}
            ticks={[0, 2500, 5000]}
            tickFormatter={(v) => `$${v.toLocaleString()}`}
            tick={{ fontSize: 11, fill: "#6b7280" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="service"
            tick={{ fontSize: 12, fill: "#374151" }}
            axisLine={false}
            tickLine={false}
            width={108}
          />
          <Tooltip content={<RangeTooltip />} cursor={{ fill: "rgba(20,184,166,0.06)" }} />
          {/* Invisible base bar (low) */}
          <Bar dataKey="low" stackId="a" fill="transparent" isAnimationActive={false} />
          {/* Visible range bar (high - low) */}
          <Bar dataKey={(d) => d.high - d.low} stackId="a" radius={[0, 4, 4, 0]} isAnimationActive>
            {rangeChartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={index % 2 === 0 ? "#0d9488" : "#14b8a6"}
              />
            ))}
            <LabelList
              dataKey={(d: Record<string, unknown>) => `$${(d.high as number).toLocaleString()}`}
              position="right"
              style={{ fontSize: 11, fill: "#6b7280" }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <p className="text-xs text-center text-gray-400 mt-2">
        New decks start at about $10,500 and are quoted individually.
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────────
   2. STANDARD VS. COMPLEX PROJECT COST CHART
   Grouped vertical bars per service category
   ───────────────────────────────────────────── */

const complexData = [
  { service: "Drywall", standard: 300, complex: 2450 },
  { service: "Deck Repair", standard: 800, complex: 4500 },
  { service: "Door Repair", standard: 300, complex: 1460 },
  { service: "Fence Repair", standard: 650, complex: 1800 },
  { service: "Ceiling Fan", standard: 300, complex: 600 },
  { service: "Exterior Trim", standard: 400, complex: 1300 },
];

interface ComplexTooltipProps {
  active?: boolean;
  label?: string;
  payload?: Array<{ name: string; value: number; color: string }>;
}

function ComplexTooltip({ active, label, payload }: ComplexTooltipProps) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg px-4 py-3 text-sm">
        <p className="font-semibold text-gray-800 mb-2">{label}</p>
        {payload.map((p) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: ${p.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
}

export function StandardVsComplexChart() {
  return (
    <div className="w-full">
      <h3 className="text-base font-semibold text-gray-700 mb-1 text-center">
        Standard vs. Complex Project Cost
      </h3>
      <p className="text-xs text-gray-400 text-center mb-4">
        Why price ranges are wide — complexity changes everything.
      </p>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={complexData}
          margin={{ top: 4, right: 16, left: 8, bottom: 4 }}
          barCategoryGap="30%"
          barGap={4}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
          <XAxis
            dataKey="service"
            tick={{ fontSize: 11, fill: "#374151" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => `$${v}`}
            tick={{ fontSize: 11, fill: "#6b7280" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<ComplexTooltip />} cursor={{ fill: "rgba(20,184,166,0.06)" }} />
          <Legend
            wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
            formatter={(value) =>
              value === "standard" ? "Standard Project" : "Complex Project"
            }
          />
          <Bar dataKey="standard" name="standard" fill="#0d9488" radius={[4, 4, 0, 0]}>
            <LabelList
              dataKey="standard"
              position="top"
              formatter={(v: number) => `$${v}`}
              style={{ fontSize: 10, fill: "#6b7280" }}
            />
          </Bar>
          <Bar dataKey="complex" name="complex" fill="#f97316" radius={[4, 4, 0, 0]}>
            <LabelList
              dataKey="complex"
              position="top"
              formatter={(v: number) => `$${v}`}
              style={{ fontSize: 10, fill: "#6b7280" }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <p className="text-xs text-center text-gray-400 mt-2">
        Example prices — your project may vary. Free estimates available.
      </p>
    </div>
  );
}
