import React from "react";
import { useNavigate } from "react-router-dom";
import InvoiceHistory from "../components/InvoiceHistory";
import useBilling from "../hooks/useBilling";

function InvoiceHistoryPage() {
  const { invoices, deleteInvoice } = useBilling();
  const navigate = useNavigate();

  const handleViewInvoice = (invoice) => {
    navigate(`/invoice/${invoice.id}`);
  };

  return (
    <div className="page">
      <h1>Invoice History</h1>
      <InvoiceHistory
        invoices={invoices}
        loadInvoice={handleViewInvoice}
        deleteInvoice={deleteInvoice}
      />
    </div>
  );
}

export default InvoiceHistoryPage;
