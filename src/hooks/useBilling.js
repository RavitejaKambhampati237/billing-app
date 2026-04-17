import { useMemo, useRef, useState } from "react";
import productList from "../data/products";
import useLocalStorage from "./useLocalStorage";
import { generateInvoiceNumber } from "../utils/invoiceUtils";
import { generateInvoicePDF } from "../utils/pdfUtils";
import { getProductImage } from "../utils/productImage";
function useBilling() {
  const invoiceRef = useRef(null);

  const [products, setProducts] = useLocalStorage("products", productList);
  const [cart, setCart] = useLocalStorage("cart", []);
  const [customerName, setCustomerName] = useLocalStorage("customerName", "");
  const [customerPhone, setCustomerPhone] = useLocalStorage(
    "customerPhone",
    "",
  );
  const [customerEmail, setCustomerEmail] = useLocalStorage(
    "customerEmail",
    "",
  );
  const [taxPercent, setTaxPercent] = useLocalStorage("taxPercent", 0);
  const [invoices, setInvoices] = useLocalStorage("invoices", []);
  const [invoiceNumber, setInvoiceNumber] = useLocalStorage(
    "invoiceNumber",
    generateInvoiceNumber(),
  );

  const [selectedId, setSelectedId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [newProductName, setNewProductName] = useState("");
  const [newProductSize, setNewProductSize] = useState("");
  const [newProductPrice, setNewProductPrice] = useState("");
  const [editingProductId, setEditingProductId] = useState(null);
  const [editProductName, setEditProductName] = useState("");
  const [editProductSize, setEditProductSize] = useState("");
  const [editProductPrice, setEditProductPrice] = useState("");

  const selectedProduct = products.find(
    (product) => product.id === Number(selectedId),
  );

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  const taxAmount = useMemo(() => {
    return (subtotal * Number(taxPercent || 0)) / 100;
  }, [subtotal, taxPercent]);

  const total = subtotal + taxAmount;

  const addToCart = () => {
    if (!selectedProduct || Number(quantity) < 1) return;

    const existingItem = cart.find((item) => item.id === selectedProduct.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === selectedProduct.id
            ? { ...item, quantity: item.quantity + Number(quantity) }
            : item,
        ),
      );
    } else {
      setCart([...cart, { ...selectedProduct, quantity: Number(quantity) }]);
    }

    setQuantity(1);
    setSelectedId("");
  };

  const addNewProduct = () => {
    if (!newProductName || !newProductSize || !newProductPrice) return;

    const newProduct = {
      id: Date.now(),
      name: newProductName,
      size: newProductSize,
      price: Number(newProductPrice),
      image: getProductImage(newProductName),
    };

    setProducts([...products, newProduct]);
    setNewProductName("");
    setNewProductSize("");
    setNewProductPrice("");
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateItemQuantity = (id, value) => {
    const qty = Number(value);
    if (qty < 1) return;

    setCart(
      cart.map((item) => (item.id === id ? { ...item, quantity: qty } : item)),
    );
  };

  const saveInvoice = () => {
    if (cart.length === 0) {
      alert("Please add products first");
      return;
    }

    const alreadyExists = invoices.some(
      (invoice) => invoice.invoiceNumber === invoiceNumber,
    );

    if (alreadyExists) {
      alert("This invoice is already saved");
      return;
    }

    const newInvoice = {
      id: Date.now(),
      invoiceNumber,
      date: new Date().toLocaleDateString(),
      customerName,
      customerPhone,
      customerEmail,
      taxPercent: Number(taxPercent),
      subtotal,
      taxAmount,
      total,
      cart,
    };

    setInvoices([newInvoice, ...invoices]);
    alert("Invoice saved successfully");
  };

  const loadInvoice = (invoice) => {
    setCart(invoice.cart || []);
    setCustomerName(invoice.customerName || "");
    setCustomerPhone(invoice.customerPhone || "");
    setCustomerEmail(invoice.customerEmail || "");
    setTaxPercent(invoice.taxPercent || 0);
    setInvoiceNumber(invoice.invoiceNumber || generateInvoiceNumber());

    setTimeout(() => {
      invoiceRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  const deleteInvoice = (id) => {
    setInvoices(invoices.filter((invoice) => invoice.id !== id));
  };

  const newBill = () => {
    setCart([]);
    setCustomerName("");
    setCustomerPhone("");
    setCustomerEmail("");
    setTaxPercent(0);
    setSelectedId("");
    setQuantity(1);
    setInvoiceNumber(generateInvoiceNumber());
  };

  const printInvoice = () => {
    window.print();
  };

  const sendInvoiceByEmail = async () => {
    try {
      if (!customerEmail) {
        alert("Please enter customer email");
        return;
      }

      if (!invoiceRef.current) {
        alert("Invoice section not found");
        return;
      }

      const pdfBlob = await generateInvoicePDF(invoiceRef.current);

      const formData = new FormData();
      formData.append("pdf", pdfBlob, `${invoiceNumber}.pdf`);
      formData.append("customerEmail", customerEmail);
      formData.append("customerName", customerName);
      formData.append("invoiceNumber", invoiceNumber);

      const response = await fetch("http://localhost:5000/send-email-invoice", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        alert("Invoice email sent successfully");
      } else {
        alert(result.error || result.message || "Failed to send email invoice");
      }
    } catch (error) {
      console.error("EMAIL FRONTEND ERROR:", error);
      alert("Frontend email error: " + error.message);
    }
  };

  const sendInvoiceBySMS = async () => {
    try {
      if (!customerPhone) {
        alert("Please enter customer phone number");
        return;
      }

      const response = await fetch("http://localhost:5000/send-sms-invoice", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerPhone,
          invoiceNumber,
          total,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        alert("SMS sent successfully");
      } else {
        alert(result.error || result.message || "Failed to send SMS");
      }
    } catch (error) {
      console.error("SMS FRONTEND ERROR:", error);
      alert("Frontend SMS error: " + error.message);
    }
  };

  const sendInvoiceByWhatsApp = async () => {
    try {
      if (!customerPhone) {
        alert("Please enter customer phone number");
        return;
      }

      const response = await fetch(
        "http://localhost:5000/send-whatsapp-invoice",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            customerPhone,
            customerName,
            invoiceNumber,
            total,
          }),
        },
      );

      const result = await response.json();

      if (response.ok) {
        alert("WhatsApp message sent successfully");
      } else {
        alert(
          result.error || result.message || "Failed to send WhatsApp message",
        );
      }
    } catch (error) {
      console.error("WHATSAPP FRONTEND ERROR:", error);
      alert("Frontend WhatsApp error: " + error.message);
    }
  };
  const startEditProduct = (product) => {
    setEditingProductId(product.id);
    setEditProductName(product.name);
    setEditProductSize(product.size);
    setEditProductPrice(product.price);
  };

  const updateProduct = () => {
    if (!editProductName || !editProductSize || !editProductPrice) {
      alert("Please fill all fields");
      return;
    }

    const updatedProducts = products.map((product) =>
      product.id === editingProductId
        ? {
            ...product,
            name: editProductName,
            size: editProductSize,
            price: Number(editProductPrice),
          }
        : product,
    );

    setProducts(updatedProducts);

    setEditingProductId(null);
    setEditProductName("");
    setEditProductSize("");
    setEditProductPrice("");
  };

  const cancelEditProduct = () => {
    setEditingProductId(null);
    setEditProductName("");
    setEditProductSize("");
    setEditProductPrice("");
  };

  return {
    invoiceRef,
    products,
    selectedId,
    setSelectedId,
    quantity,
    setQuantity,
    cart,
    customerName,
    setCustomerName,
    customerPhone,
    setCustomerPhone,
    customerEmail,
    setCustomerEmail,
    taxPercent,
    setTaxPercent,
    invoices,
    invoiceNumber,
    newProductName,
    setNewProductName,
    newProductSize,
    setNewProductSize,
    newProductPrice,
    setNewProductPrice,
    subtotal,
    taxAmount,
    total,
    addToCart,
    addNewProduct,
    removeItem,
    updateItemQuantity,
    saveInvoice,
    loadInvoice,
    deleteInvoice,
    newBill,
    printInvoice,
    sendInvoiceByEmail,
    sendInvoiceBySMS,
    sendInvoiceByWhatsApp,
    editingProductId,
    editProductName,
    setEditProductName,
    editProductSize,
    setEditProductSize,
    editProductPrice,
    setEditProductPrice,
    startEditProduct,
    updateProduct,
    cancelEditProduct,
  };
}

export default useBilling;
