import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";

import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import ProductPage from "./pages/ProductPage";
import BillingPage from "./pages/BillingPage";
import Reports from "./pages/Reports";
import Layout from "./components/Layout";

function App() {

  const isLoggedIn = localStorage.getItem("login") === "true";

  const Private = ({ children }) =>
    isLoggedIn ? children : <Navigate to="/login" />;

  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>

          {/* Default route */}
          <Route path="/" element={
            isLoggedIn ? <Navigate to="/dashboard" /> : <Navigate to="/login" />
          } />

          <Route path="/login" element={<LoginPage />} />

          <Route path="/dashboard" element={
            <Private>
              <Layout><Dashboard /></Layout>
            </Private>
          } />

          <Route path="/products" element={
            <Private>
              <Layout><ProductPage /></Layout>
            </Private>
          } />

          <Route path="/billing" element={
            <Private>
              <Layout><BillingPage /></Layout>
            </Private>
          } />

          <Route path="/reports" element={
            <Private>
              <Layout><Reports /></Layout>
            </Private>
          } />

        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;