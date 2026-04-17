import React from "react";

function CustomerForm({
  customerName,
  setCustomerName,
  customerPhone,
  setCustomerPhone,
  customerEmail,
  setCustomerEmail,
  taxPercent,
  setTaxPercent,
}) {
  return (
    <div className="no-print">
      <h5 className="card-title">Customer Details</h5>

      <div className="mb-3">
        <label className="form-label">Customer Name</label>
        <input
          type="text"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Enter customer name"
          className="form-control"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Customer Phone</label>
        <input
          type="text"
          value={customerPhone}
          onChange={(e) => setCustomerPhone(e.target.value)}
          placeholder="Enter phone number like +15551234567"
          className="form-control"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Customer Email</label>
        <input
          type="email"
          value={customerEmail}
          onChange={(e) => setCustomerEmail(e.target.value)}
          placeholder="Enter email address"
          className="form-control"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Tax %</label>
        <input
          type="number"
          value={taxPercent}
          onChange={(e) => setTaxPercent(e.target.value)}
          className="form-control"
        />
      </div>
    </div>
  );
}

export default CustomerForm;
