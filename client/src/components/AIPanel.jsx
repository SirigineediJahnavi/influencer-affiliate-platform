export default function AIPanel({ prediction, insights, alerts, onRefresh }) {
  return (
    <section className="ai-grid">
      <article className="panel">
        <h3>AI Sales Forecast</h3>
        <button className="tiny-btn" onClick={() => onRefresh(30)}>
          Predict 30 days
        </button>
        <ul className="list-clean">
          {(prediction?.forecast || []).slice(0, 7).map((p) => (
            <li key={p.date}>
              <span>{p.date}</span>
              <strong>${Number(p.predictedRevenue).toFixed(2)}</strong>
            </li>
          ))}
        </ul>
      </article>

      <article className="panel">
        <h3>AI Performance Insights</h3>
        <ul className="list-clean">
          {(insights?.insights || []).map((line, idx) => (
            <li key={`${line}-${idx}`}>{line}</li>
          ))}
        </ul>
      </article>

      <article className="panel">
        <h3>Fraud Detection</h3>
        <ul className="list-clean">
          {(alerts?.alerts || []).map((line, idx) => (
            <li key={`${line}-${idx}`}>{line}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}
