import React from "react";
import ProductManager from "./ProductManager";
import AddProductForm from "./AddProductForm";
import CartTable from "./CartTable";
import Invoice from "./Invoice";
import InvoiceHistory from "./InvoiceHistory";
import useBilling from "../hooks/useBilling";

function BillingLayout() {
  const billing = useBilling();

  return (
    <div className="app-page">
      <h1 className="app-heading">Cold Drinks Billing App</h1>

      <div className="app-container">
        <div className="left-section no-print">
          <ProductManager
            products={billing.products}
            selectedId={billing.selectedId}
            setSelectedId={billing.setSelectedId}
            quantity={billing.quantity}
            setQuantity={billing.setQuantity}
            addToCart={billing.addToCart}
          />

          <AddProductForm
            newProductName={billing.newProductName}
            setNewProductName={billing.setNewProductName}
            newProductSize={billing.newProductSize}
            setNewProductSize={billing.setNewProductSize}
            newProductPrice={billing.newProductPrice}
            setNewProductPrice={billing.setNewProductPrice}
            addNewProduct={billing.addNewProduct}
          />

          <CartTable
            cart={billing.cart}
            updateItemQuantity={billing.updateItemQuantity}
            removeItem={billing.removeItem}
          />

          <InvoiceHistory
            invoices={billing.invoices}
            loadInvoice={billing.loadInvoice}
            deleteInvoice={billing.deleteInvoice}
          />
        </div>

        <div className="right-section">
          <Invoice
            customerName={billing.customerName}
            setCustomerName={billing.setCustomerName}
            customerPhone={billing.customerPhone}
            setCustomerPhone={billing.setCustomerPhone}
            customerEmail={billing.customerEmail}
            setCustomerEmail={billing.setCustomerEmail}
            sendInvoiceByEmail={billing.sendInvoiceByEmail}
            sendInvoiceByWhatsApp={billing.sendInvoiceByWhatsApp}
            sendInvoiceBySMS={billing.sendInvoiceBySMS}
            taxPercent={billing.taxPercent}
            setTaxPercent={billing.setTaxPercent}
            cart={billing.cart}
            subtotal={billing.subtotal}
            taxAmount={billing.taxAmount}
            total={billing.total}
            invoiceNumber={billing.invoiceNumber}
            printInvoice={billing.printInvoice}
            newBill={billing.newBill}
            saveInvoice={billing.saveInvoice}
            invoiceRef={billing.invoiceRef}
          />
        </div>
      </div>
    </div>
  );
}

export default BillingLayout;
