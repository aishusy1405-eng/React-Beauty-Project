import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";

function Dashboard() {
  const { cart } = useContext(CartContext);
  const [time, setTime] = useState(new Date());

  // Static 20 Beauty Products
  const [products] = useState([
    { id: 1, name: "Lipstick - Ruby Red", price: 499, qty: 12 },
    { id: 2, name: "Eyeliner - Jet Black", price: 299, qty: 8 },
    { id: 3, name: "Face Foundation - Beige", price: 799, qty: 6 },
    { id: 4, name: "Blush - Coral Pink", price: 399, qty: 10 },
    { id: 5, name: "Mascara - Volumizing", price: 349, qty: 5 },
    { id: 6, name: "Nail Polish - Cherry Red", price: 199, qty: 4 },
    { id: 7, name: "Lip Gloss - Shimmer Pink", price: 249, qty: 7 },
    { id: 8, name: "Compact Powder - Natural", price: 299, qty: 15 },
    { id: 9, name: "Face Serum - Vitamin C", price: 999, qty: 3 },
    { id: 10, name: "Moisturizer - Hydrating", price: 599, qty: 9 },
    { id: 11, name: "Makeup Remover - Gentle", price: 349, qty: 6 },
    { id: 12, name: "Highlighter - Glow", price: 449, qty: 5 },
    { id: 13, name: "Bronzer - Sun Kissed", price: 399, qty: 8 },
    { id: 14, name: "Lip Balm - Strawberry", price: 149, qty: 12 },
    { id: 15, name: "Face Mask - Clay", price: 299, qty: 7 },
    { id: 16, name: "Eye Shadow Palette - Nude", price: 799, qty: 10 },
    { id: 17, name: "Setting Spray - Matte", price: 349, qty: 4 },
    { id: 18, name: "Primer - Smooth Base", price: 499, qty: 6 },
    { id: 19, name: "Concealer - Light Beige", price: 399, qty: 9 },
    { id: 20, name: "Perfume - Floral", price: 1299, qty: 2 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const totalStockValue = products.reduce((sum, p) => sum + Number(p.price || 0), 0);
  const totalCartValue = cart.reduce((sum, item) => sum + (item.price || 0) * (item.qty || 0), 0);
  const totalStockQty = products.reduce((sum, p) => sum + (p.qty || 0), 0);

  return (
    <div style={{ padding: 20 }}>
      {/* Scrolling title using CSS */}
      <div
        style={{
          background: "#ff1493",
          color: "white",
          padding: "10px 0",
          borderRadius: 5,
          fontWeight: "bold",
          fontSize: 24,
          overflow: "hidden",
          whiteSpace: "nowrap",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "inline-block",
            paddingLeft: "100%",
            animation: "scrollText 15s linear infinite",
          }}
        >
          GlowAura Dashboard ✨
        </div>

        <style>
          {`
            @keyframes scrollText {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-100%); }
            }
          `}
        </style>
      </div>

      <p>Beauty Billing Admin Panel</p>
      <hr />

      <h3>📊 Overview</h3>
      <div style={{ display: "flex", gap: 30, marginTop: 20, flexWrap: "wrap" }}>
        <StatCard title="Total Products" value={products.length} />
        <StatCard title="Cart Items" value={cart.length} />
        <StatCard title="Stock Value" value={`₹ ${totalStockValue}`} />
        <StatCard title="Cart Value" value={`₹ ${totalCartValue}`} />
        <StatCard title="Total Stock Qty" value={totalStockQty} />
      </div>

      <hr style={{ marginTop: 30 }} />

      <h3>🕒 Live Time</h3>
      <p>{time.toLocaleString()}</p>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div
      style={{
        background: "#fff0f5",
        padding: 20,
        borderRadius: 10,
        width: 180,
        textAlign: "center",
        boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h4>{title}</h4>
      <p>{value}</p>
    </div>
  );
}

export default Dashboard;