const Navbar = () => {
  return (
    <nav style={{
      background: "#4CAF50",
      padding: "15px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      color: "white"
    }}>
      <h2 style={{ margin: 0 }}>✈️ Travel Planner</h2>

      <div style={{ display: "flex", gap: "15px" }}>
        <span>Home</span>
        <span>Trips</span>
        <span>About</span>
      </div>
    </nav>
  );
};

export default Navbar;

