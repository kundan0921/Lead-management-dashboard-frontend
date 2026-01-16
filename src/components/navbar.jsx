export default function Navbar() {
  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div style={{ background: "#2563eb", color: "white", padding: "10px", display: "flex", justifyContent: "space-between" }}>
      <span>Lead CRM</span>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
