import React from "react";
import useBilling from "../hooks/useBilling";

function Dashboard() {
  const { invoices } = useBilling();

  const totalSales = invoices.reduce((sum, invoice) => sum + invoice.total, 0);

  return (
    <div className="page">
      <h1>Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Invoices</h3>
          <p>{invoices.length}</p>
        </div>

        <div className="stat-card">
          <h3>Total Sales</h3>
          <p>₹{totalSales.toFixed(2)}</p>
        </div>
      </div>

      <div className="card">
        <h2>Recent Invoices</h2>
        {invoices.length === 0 ? (
          <p>No invoices yet.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Invoice No</th>
                <th>Customer</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {invoices.slice(0, 5).map((invoice) => (
                <tr key={invoice.id}>
                  <td>{invoice.invoiceNumber}</td>
                  <td>{invoice.customerName || "Walk-in Customer"}</td>
                  <td>₹{invoice.total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
