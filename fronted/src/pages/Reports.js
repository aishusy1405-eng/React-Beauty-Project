import { useEffect, useState, useMemo } from "react";
import api from "../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts";

import { jsPDF } from "jspdf";           // ✅ Correct import
import autoTable from "jspdf-autotable"; // ✅ Correct import

function Reports() {
  const [bills, setBills] = useState([]);
  const [graphData, setGraphData] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // Fetch bills
  useEffect(() => {
    api.get("/bills").then(res => setBills(res.data));
  }, []);

  const isSameDay = (d1, d2) =>
    d1.getDate() === d2.getDate() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getFullYear() === d2.getFullYear();

  const filteredBills = useMemo(() => {
    const today = new Date();
    return bills
      .filter(bill => filter === "all" || isSameDay(new Date(bill.date), today))
      .filter(bill =>
        bill.customerName.toLowerCase().includes(search.toLowerCase())
      );
  }, [bills, filter, search]);

  // Graph data
  useEffect(() => {
    const productSales = {};
    const dailyRevenue = {};

    filteredBills.forEach(bill => {
      bill.items.forEach(item => {
        productSales[item.name] = (productSales[item.name] || 0) + item.price * item.qty;
      });

      const dateKey = new Date(bill.date).toLocaleDateString();
      dailyRevenue[dateKey] = (dailyRevenue[dateKey] || 0) + bill.total;
    });

    const productData = Object.keys(productSales).map(name => ({
      name,
      revenue: productSales[name]
    }));

    const dailyData = Object.keys(dailyRevenue).map(date => ({
      date,
      revenue: dailyRevenue[date]
    }));

    setGraphData({ productData, dailyData });
  }, [filteredBills]);

  const summary = useMemo(() => {
    let totalRevenue = 0;
    let totalGST = 0;
    filteredBills.forEach(bill => {
      totalRevenue += bill.total;
      totalGST += bill.total * 0.18;
    });
    return {
      totalRevenue,
      totalGST,
      totalBills: filteredBills.length
    };
  }, [filteredBills]);

  // ✅ Corrected print invoice function
  const printInvoice = (bill) => {
    const doc = new jsPDF();
    const gst = bill.total * 0.18;
    const finalAmount = bill.total + gst;
    const date = new Date(bill.date).toLocaleString();

    doc.setFontSize(18);
    doc.text("GlowAura Beauty Store", 60, 20);
    doc.setFontSize(12);
    doc.text("Phone: 9876543210", 14, 35);
    doc.text("Address: Pune, Maharashtra", 14, 42);
    doc.text(`Customer: ${bill.customerName}`, 14, 55);
    doc.text(`Phone: ${bill.phone}`, 14, 62);
    doc.text(`Address: ${bill.address}`, 14, 69);
    doc.text(`Date: ${date}`, 140, 55);

    autoTable(doc, {
      startY: 80,
      head: [["Product", "Price", "Qty", "Total"]],
      body: bill.items.map(item => [item.name, item.price, item.qty, item.price * item.qty])
    });

    const finalY = doc.lastAutoTable.finalY + 10;
    doc.text(`Subtotal: ₹ ${bill.total}`, 140, finalY);
    doc.text(`GST (18%): ₹ ${gst}`, 140, finalY + 6);
    doc.setFontSize(14);
    doc.text(`Grand Total: ₹ ${finalAmount}`, 140, finalY + 14);

    doc.save(`Invoice_${bill.customerName}.pdf`);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>📊 Sales Reports</h2>

      {/* Summary Cards */}
      <div style={{ display: "flex", gap: 20, marginBottom: 20 }}>
        <div style={{ padding: 10, border: "1px solid #ccc", borderRadius: 5 }}>
          <h4>Total Revenue</h4>
          <p>₹ {summary.totalRevenue}</p>
        </div>
        <div style={{ padding: 10, border: "1px solid #ccc", borderRadius: 5 }}>
          <h4>Total GST</h4>
          <p>₹ {summary.totalGST}</p>
        </div>
        <div style={{ padding: 10, border: "1px solid #ccc", borderRadius: 5 }}>
          <h4>Total Bills</h4>
          <p>{summary.totalBills}</p>
        </div>
      </div>

      {/* Filter & Search */}
      <div style={{ marginBottom: 15 }}>
        <button onClick={() => setFilter("all")}>All Bills</button>
        <button onClick={() => setFilter("today")} style={{ marginLeft: 10 }}>
          Today's Bills
        </button>
        <input
          placeholder="Search Customer"
          style={{ marginLeft: 20 }}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Graphs */}
      <h3>Revenue by Product</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={graphData.productData || []}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="revenue" fill="#ff69b4" />
        </BarChart>
      </ResponsiveContainer>

      <h3>Daily Revenue</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={graphData.dailyData || []}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="revenue" stroke="#ff1493" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>

      {/* Bills */}
      {filteredBills.length === 0 ? (
        <p>No Bills Found</p>
      ) : (
        filteredBills.map(bill => {
          const gst = bill.total * 0.18;
          const finalAmount = bill.total + gst;

          return (
            <div
              key={bill.id}
              style={{
                border: "1px solid gray",
                padding: 15,
                marginBottom: 20,
                borderRadius: 5
              }}
            >
              <h3>Invoice #{bill.id}</h3>
              <p><b>Date:</b> {new Date(bill.date).toLocaleString()}</p>
              <p><b>Customer:</b> {bill.customerName}</p>
              <p><b>Phone:</b> {bill.phone}</p>
              <p><b>Address:</b> {bill.address}</p>

              <table border="1" width="100%" cellPadding="5">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {bill.items.map(item => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{item.price}</td>
                      <td>{item.qty}</td>
                      <td>{item.price * item.qty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h4>Subtotal: ₹ {bill.total}</h4>
              <h4>GST (18%): ₹ {gst}</h4>
              <h3>Grand Total: ₹ {finalAmount}</h3>

              <button
                style={{
                  marginTop: 10,
                  padding: 5,
                  background: "#ff1493",
                  color: "white",
                  border: "none",
                  borderRadius: 5
                }}
                onClick={() => printInvoice(bill)}
              >
                🖨 Print Invoice
              </button>
            </div>
          );
        })
      )}
    </div>
  );
}

export default Reports;