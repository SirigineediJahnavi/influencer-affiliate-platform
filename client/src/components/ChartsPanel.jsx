import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const pieColors = ["#ff7a18", "#ffd200", "#0ea5e9"];

export default function ChartsPanel({ overview }) {
  const salesData = overview?.salesOverTime || [];
  const topData = overview?.topInfluencers || [];
  const splitData = overview?.revenueSplit || [];

  return (
    <section className="charts-layout">
      <article className="panel">
        <h3>Sales Over Time</h3>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#445" />
            <XAxis dataKey="_id" stroke="#bbb" />
            <YAxis stroke="#bbb" />
            <Tooltip />
            <Line type="monotone" dataKey="revenue" stroke="#ffd200" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </article>

      <article className="panel">
        <h3>Top Influencers</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={topData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#445" />
            <XAxis dataKey="_id" stroke="#bbb" />
            <YAxis stroke="#bbb" />
            <Tooltip />
            <Legend />
            <Bar dataKey="revenue" fill="#ff7a18" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </article>

      <article className="panel panel-wide">
        <h3>Revenue Split by Payment Status</h3>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie data={splitData} dataKey="value" nameKey="_id" outerRadius={96} label>
              {splitData.map((entry, index) => (
                <Cell key={entry._id} fill={pieColors[index % pieColors.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </article>
    </section>
  );
}
