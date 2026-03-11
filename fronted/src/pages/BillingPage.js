import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import api from "../services/api";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import logo from "../logo.png";

function BillingPage() {
  const { cart, removeFromCart } = useContext(CartContext);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const gst = total * 0.18;
  const finalAmount = total + gst;

  const saveBill = () => {
    if (!customerName || !phone || !address) {
      alert("Please fill all customer details before saving!");
      return;
    }
    api.post("/bills", {
      customerName,
      phone,
      address,
      items: cart,
      total
    }).then(() => alert("Bill Saved"));
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    const date = new Date().toLocaleString();

    doc.addImage(logo, "PNG", 14, 10, 30, 30);

    doc.setFontSize(18);
    doc.text("GlowAura Beauty Store", 60, 20);

    doc.setFontSize(12);
    doc.text(`Customer: ${customerName}`, 14, 50);
    doc.text(`Phone: ${phone}`, 14, 56);
    doc.text(`Address: ${address}`, 14, 62);
    doc.text(`Date: ${date}`, 140, 50);

    autoTable(doc, {
      startY: 70,
      head: [["Product", "Price", "Qty", "Total"]],
      body: cart.map(item => [
        item.name,
        item.price,
        item.qty,
        item.price * item.qty
      ])
    });

    const finalY = doc.lastAutoTable.finalY + 10;
    doc.text(`Subtotal: ₹ ${total}`, 140, finalY);
    doc.text(`GST (18%): ₹ ${gst}`, 140, finalY + 6);
    doc.text(`Grand Total: ₹ ${finalAmount}`, 140, finalY + 12);

    doc.save(`Invoice_${customerName}.pdf`);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ textDecoration: "underline", color: "#ff1493" }}>Billing</h2>

      <input
        placeholder="Customer Name"
        onChange={e => setCustomerName(e.target.value)}
        style={{ marginRight: 10 }}
      />
      <input
        placeholder="Phone"
        onChange={e => setPhone(e.target.value)}
        style={{ marginRight: 10 }}
      />
      <input
        placeholder="Address"
        onChange={e => setAddress(e.target.value)}
      />

      {/* Scrollable cart area */}
      <div style={{ maxHeight: 200, overflowY: "auto", marginTop: 20, border: "1px solid #ccc", padding: 10, borderRadius: 5 }}>
        {cart.map(item => (
          <div
            key={item.id}
            style={{
              padding: 5,
              marginBottom: 5,
              background: item.price > 1000 ? "#ffe4e1" : "#f9f9f9",
              borderRadius: 5,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <span>{item.name} - ₹{item.price} x {item.qty}</span>
            <button
              style={{ background: "#ff1493", color: "white", border: "none", borderRadius: 5, padding: "2px 6px" }}
              onClick={() => removeFromCart(item.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* Live GST & Grand Total */}
      <div style={{ marginTop: 20 }}>
        <h3>Subtotal: ₹{total}</h3>
        <h4>GST (18%): ₹{gst.toFixed(2)}</h4>
        <h3>Grand Total: ₹{finalAmount.toFixed(2)}</h3>
      </div>

      <button
        onClick={saveBill}
        style={{ marginTop: 10, marginRight: 10, padding: "5px 10px", background: "#32cd32", color: "white", border: "none", borderRadius: 5 }}
      >
        Save Bill
      </button>
      <button
        onClick={generatePDF}
        style={{ marginTop: 10, padding: "5px 10px", background: "#ff1493", color: "white", border: "none", borderRadius: 5 }}
      >
        Download Invoice PDF
      </button>
    </div>
  );
}

export default BillingPage;