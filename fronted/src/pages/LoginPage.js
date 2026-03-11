import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const navigate = useNavigate();

  const login = () => {
    if (u === "admin" && p === "123") {
      localStorage.setItem("login", "true");
      localStorage.setItem("username", u);
      navigate("/dashboard");
    } else alert("Wrong login");
  };

  return (
    <div style={{ textAlign: "center", marginTop: 100 }}>
      <h2>GlowAura Login</h2>
      <input placeholder="Username" onChange={e => setU(e.target.value)} /><br/><br/>
      <input type="password" placeholder="Password" onChange={e => setP(e.target.value)} /><br/><br/>
      <button onClick={login}>Login</button>
    </div>
  );
}

export default LoginPage;