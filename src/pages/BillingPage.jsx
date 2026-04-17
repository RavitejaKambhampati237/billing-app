import React from "react";
import ProductManager from "../components/ProductManager";
import AddProductForm from "../components/AddProductForm";
import CartTable from "../components/CartTable";
import Invoice from "../components/Invoice";
import useBilling from "../hooks/useBilling";

function BillingPage() {
  const billing = useBilling();

  return (
    <div className="container-fluid">
      <h2 className="page-title">New Billing</h2>

      <div className="row g-4">
        <div className="col-lg-7 no-print">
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
        </div>

        <div className="col-lg-5 print-full">
          <Invoice
            customerName={billing.customerName}
            setCustomerName={billing.setCustomerName}
            customerPhone={billing.customerPhone}
            setCustomerPhone={billing.setCustomerPhone}
            customerEmail={billing.customerEmail}
            setCustomerEmail={billing.setCustomerEmail}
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
            sendInvoiceByEmail={billing.sendInvoiceByEmail}
            sendInvoiceByWhatsApp={billing.sendInvoiceByWhatsApp}
            sendInvoiceBySMS={billing.sendInvoiceBySMS}
            invoiceRef={billing.invoiceRef}
          />
        </div>
      </div>
    </div>
  );
}

export default BillingPage;
