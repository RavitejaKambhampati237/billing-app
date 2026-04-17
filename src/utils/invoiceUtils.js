export function generateInvoiceNumber() {
  return "INV-" + new Date().getTime().toString().slice(-6);
}
