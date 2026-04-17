import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import useBilling from "../hooks/useBilling";

function InvoiceDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { invoices } = useBilling();

  const invoice = invoices.find((item) => String(item.id) === id);

  if (!invoice) {
    return (
      <div className="container mt-4">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="mb-3">Invoice Not Found</h3>
            <button
              className="btn btn-primary"
              onClick={() => navigate("/history")}
            >
              Back to History
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-sm print-area">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3 no-print">
            <h3 className="mb-0">Invoice Details</h3>
            <div>
              <button
                className="btn btn-secondary me-2"
                onClick={() => navigate("/history")}
              >
                Back
              </button>
              <button className="btn btn-dark" onClick={handlePrint}>
                Print Invoice
              </button>
            </div>
          </div>

          <h4 className="mb-3">Invoice</h4>

          <p>
            <strong>Invoice No:</strong> {invoice.invoiceNumber}
          </p>
          <p>
            <strong>Date:</strong> {invoice.date}
          </p>
          <p>
            <strong>Customer:</strong>{" "}
            {invoice.customerName || "Walk-in Customer"}
          </p>
          <p>
            <strong>Phone:</strong> {invoice.customerPhone || "-"}
          </p>
          <p>
            <strong>Email:</strong> {invoice.customerEmail || "-"}
          </p>

          <div className="table-responsive mt-3">
            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Rate</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {invoice.cart && invoice.cart.length > 0 ? (
                  invoice.cart.map((item, index) => (
                    <tr key={index}>
                      <td>
                        {item.name} - {item.size}
                      </td>
                      <td>{item.quantity}</td>
                      <td>₹{item.price}</td>
                      <td>₹{item.price * item.quantity}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4">No items found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-3">
            <p>
              <strong>Subtotal:</strong> ₹
              {Number(invoice.subtotal || 0).toFixed(2)}
            </p>
            <p>
              <strong>Tax:</strong> ₹{Number(invoice.taxAmount || 0).toFixed(2)}
            </p>
            <p>
              <strong>Grand Total:</strong> ₹
              {Number(invoice.total || 0).toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InvoiceDetailsPage;
