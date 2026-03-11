
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

/* ---------------- PRODUCTS ---------------- */

let products = [
  { id: 1, name: "Lipstick", price: 250 },
  { id: 2, name: "Foundation", price: 450 },
  { id: 3, name: "Compact Powder", price: 300 },
  { id: 4, name: "Eyeliner", price: 150 },
  { id: 5, name: "Mascara", price: 350 },
  { id: 6, name: "Blush", price: 280 },
  { id: 7, name: "Highlighter", price: 400 },
  { id: 8, name: "Face Wash", price: 220 },
  { id: 9, name: "Moisturizer", price: 500 },
  { id: 10, name: "Serum", price: 650 },
  { id: 11, name: "Sunscreen", price: 350 },
  { id: 12, name: "Nail Polish", price: 120 },
  { id: 13, name: "Hair Oil", price: 180 },
  { id: 14, name: "Shampoo", price: 320 },
  { id: 15, name: "Conditioner", price: 300 },
  { id: 16, name: "Perfume", price: 1200 },
  { id: 17, name: "Body Lotion", price: 260 },
  { id: 18, name: "Face Mask", price: 150 },
  { id: 19, name: "Primer", price: 380 },
  { id: 20, name: "Concealer", price: 340 }
];

let productId = 21;
let bills = [];
let billId = 1;

/* PRODUCTS API */
app.get("/products", (req, res) => res.json(products));

app.post("/products", (req, res) => {
  const p = { id: productId++, ...req.body };
  products.push(p);
  res.json(p);
});

app.put("/products/:id", (req, res) => {
  products = products.map(p =>
    p.id == req.params.id ? { ...p, ...req.body } : p
  );
  res.json("updated");
});

app.delete("/products/:id", (req, res) => {
  products = products.filter(p => p.id != req.params.id);
  res.json("deleted");
});

/* BILLING API */
app.get("/bills", (req, res) => res.json(bills));

app.post("/bills", (req, res) => {
  const newBill = {
    id: billId++,
    date: new Date(),
    ...req.body
  };
  bills.push(newBill);
  res.json(newBill);
});

app.delete("/bills/:id", (req, res) => {
  bills = bills.filter(b => b.id != req.params.id);
  res.json("deleted");
});

app.listen(5000, () => console.log("Server running on 5000"));