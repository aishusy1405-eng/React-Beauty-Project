import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductPage() {
  const { addToCart } = useContext(CartContext);

  // 20 Static Beauty Products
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

  const [search, setSearch] = useState("");

  const lowStockProducts = products.filter(p => p.qty <= 5);
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>🛍 Beauty Products</h2>

      <input
        placeholder="Search products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ padding: 5, marginBottom: 10, width: 250 }}
      />

      <div>
        {filteredProducts.map(p => (
          <div
            key={p.id}
            style={{
              marginBottom: 10,
              borderBottom: "1px solid #ccc",
              paddingBottom: 5,
            }}
          >
            <strong>{p.name}</strong> - ₹{p.price} {p.qty !== undefined ? `(Qty: ${p.qty})` : ""}
            <button
              onClick={() => addToCart(p)}
              style={{ marginLeft: 10, padding: "2px 8px" }}
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>

      {lowStockProducts.length > 0 && (
        <div style={{ marginTop: 20, background: "#ffebee", padding: 10, borderRadius: 5 }}>
          <h4 style={{ color: "#d50000" }}>⚠️ Low Stock Products</h4>
          <ul>
            {lowStockProducts.map(p => (
              <li key={p.id}>
                {p.name} - Qty: {p.qty}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ProductPage;