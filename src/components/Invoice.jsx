import React from "react";
import CustomerForm from "./CustomerForm";

function Invoice({
  customerName,
  setCustomerName,
  customerPhone,
  setCustomerPhone,
  customerEmail,
  setCustomerEmail,
  taxPercent,
  setTaxPercent,
  cart,
  subtotal,
  taxAmount,
  total,
  invoiceNumber,
  printInvoice,
  newBill,
  saveInvoice,
  sendInvoiceByEmail,
  sendInvoiceByWhatsApp,
  sendInvoiceBySMS,
  invoiceRef,
}) {
  return (
    <div className="card shadow-sm invoice-box" ref={invoiceRef}>
      <div className="card-body">
        <CustomerForm
          customerName={customerName}
          setCustomerName={setCustomerName}
          customerPhone={customerPhone}
          setCustomerPhone={setCustomerPhone}
          customerEmail={customerEmail}
          setCustomerEmail={setCustomerEmail}
          taxPercent={taxPercent}
          setTaxPercent={setTaxPercent}
        />

        <hr />

        <h5 className="card-title">Invoice</h5>

        <p>
          <strong>Invoice No:</strong> {invoiceNumber}
        </p>
        <p>
          <strong>Date:</strong> {new Date().toLocaleDateString()}
        </p>
        <p>
          <strong>Customer:</strong> {customerName || "Walk-in Customer"}
        </p>
        <p>
          <strong>Phone:</strong> {customerPhone || "-"}
        </p>
        <p>
          <strong>Email:</strong> {customerEmail || "-"}
        </p>

        <div className="table-responsive">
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
              {cart.length === 0 ? (
                <tr>
                  <td colSpan="4">No items in invoice</td>
                </tr>
              ) : (
                cart.map((item) => (
                  <tr key={item.id}>
                    <td>
                      {item.name} - {item.size}
                    </td>
                    <td>{item.quantity}</td>
                    <td>₹{item.price}</td>
                    <td>₹{item.price * item.quantity}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-3">
          <p>
            <strong>Subtotal:</strong> ₹{subtotal.toFixed(2)}
          </p>
          <p>
            <strong>Tax:</strong> ₹{taxAmount.toFixed(2)}
          </p>
          <p>
            <strong>Grand Total:</strong> ₹{total.toFixed(2)}
          </p>
        </div>

        <div className="action-buttons no-print mt-3">
          <button onClick={saveInvoice} className="btn btn-primary">
            Save Bill
          </button>
          <button
            onClick={sendInvoiceByEmail}
            className="btn btn-outline-primary"
          >
            Send Email
          </button>
          <button
            onClick={sendInvoiceByWhatsApp}
            className="btn btn-outline-success"
          >
            Send WhatsApp
          </button>
          <button
            onClick={sendInvoiceBySMS}
            className="btn btn-outline-secondary"
          >
            Send SMS
          </button>
          <button onClick={printInvoice} className="btn btn-dark">
            Print Invoice
          </button>
          <button onClick={newBill} className="btn btn-outline-danger">
            New Bill
          </button>
        </div>
      </div>
    </div>
  );
}

export default Invoice;
