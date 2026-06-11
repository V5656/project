import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#e23744",
        padding: "15px",
      }}
    >
      <Link to="/" style={{ color: "white", margin: "10px" }}>
        Home
      </Link>

      <Link to="/menu" style={{ color: "white", margin: "10px" }}>
        Menu
      </Link>

      <Link to="/order" style={{ color: "white", margin: "10px" }}>
      Order 
      </Link>

      <Link to="/about" style={{ color: "white", margin: "10px" }}>
        About
      </Link>

      <Link to="/contact" style={{ color: "white", margin: "10px" }}>
        Contact
      </Link>
    </nav>
  );
}

export default Navbar;