import Sidebar from "./sidebar";

function Layout({ children }) {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: 240, padding: 20, width: "100%" }}>
        {children}
      </div>
    </div>
  );
}

export default Layout;
