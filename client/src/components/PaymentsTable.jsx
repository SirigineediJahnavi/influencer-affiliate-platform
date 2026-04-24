export default function PaymentsTable({ payments, role, onStatusChange }) {
  return (
    <section className="panel">
      <h3>Payment History</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Order</th>
              <th>Referral</th>
              <th>Commission</th>
              <th>Payout</th>
              <th>Status</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p._id}>
                <td>{p.saleId?.orderId || "-"}</td>
                <td>{p.influencerId?.referralCode || p.saleId?.referralCode || "-"}</td>
                <td>
                  {p.saleId?.commissionPercent ? `${p.saleId.commissionPercent}% / $${p.saleId.commissionAmount}` : "-"}
                </td>
                <td>${p.payout}</td>
                <td>
                  {role === "admin" || role === "finance" ? (
                    <select value={p.status} onChange={(e) => onStatusChange(p._id, e.target.value)}>
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="paid">Paid</option>
                    </select>
                  ) : (
                    <span className={`status ${p.status}`}>{p.status}</span>
                  )}
                </td>
                <td>{new Date(p.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
