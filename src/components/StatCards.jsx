import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LabelList,
} from "recharts";

export default function StatCards({ issues }) {
  const totals = {
    total: issues.length,
    Critical: issues.filter((i) => i.severity === "Critical").length,
    High: issues.filter((i) => i.severity === "High").length,
    Medium: issues.filter((i) => i.severity === "Medium").length,
    Low: issues.filter((i) => i.severity === "Low").length,
  };

  const chartData = [
    { name: "Critical", value: totals.Critical },
    { name: "High", value: totals.High },
    { name: "Medium", value: totals.Medium },
    { name: "Low", value: totals.Low },
  ];

  return (
    <section className="cards">
      <div className="card card--center">
        <div className="card__title">Total Issues</div>
        <div className="ring">
          <span className="ring__value">{totals.total}</span>
        </div>
      </div>

      <div className="card">
        <div className="card__title">Issues by Priority</div>
        <div style={{ width: "100%", height: 180 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="#eef2f6" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 12, fill: "#475569" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip cursor={{ fill: "rgba(2,18,23,0.04)" }} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} fill="#0f5257">
                <LabelList dataKey="value" position="top" style={{ fill: "#0f172a", fontWeight: 700 }} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <div className="card__title">Critical Issues</div>
        <div className="pill pill--critical">{totals.Critical}</div>
      </div>
      <div className="card">
        <div className="card__title">High Issues</div>
        <div className="pill pill--high">{totals.High}</div>
      </div>
      <div className="card">
        <div className="card__title">Medium Issues</div>
        <div className="pill pill--medium">{totals.Medium}</div>
      </div>
      <div className="card">
        <div className="card__title">Low Issues</div>
        <div className="pill pill--low">{totals.Low}</div>
      </div>
    </section>
  );
}
