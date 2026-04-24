export default function StatsCards({ totals }) {
  const cards = [
    { label: "Total Revenue", value: `$${Number(totals?.totalRevenue || 0).toLocaleString()}` },
    { label: "Total Clicks", value: Number(totals?.totalClicks || 0).toLocaleString() },
    { label: "Conversions", value: Number(totals?.totalConversions || 0).toLocaleString() },
    { label: "Conversion Rate", value: `${totals?.conversionRate || 0}%` }
  ];

  return (
    <section className="stats-grid">
      {cards.map((card) => (
        <article key={card.label} className="stats-card">
          <p>{card.label}</p>
          <h3>{card.value}</h3>
        </article>
      ))}
    </section>
  );
}
