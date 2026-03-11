import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

const logout = () => {
  localStorage.removeItem("login");
  navigate("/login");
};

  return (
    <div style={{ width: 220, height: "100vh", background: "#ffb6c1", padding: 20, position: "fixed" }}>
      <h2>GlowAura</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 15, marginTop: 30 }}>
        <Link to="/">Dashboard</Link>
        <Link to="/products">Products</Link>
        <Link to="/billing">Billing</Link>
        <Link to="/reports">Reports</Link>

        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default Sidebar;