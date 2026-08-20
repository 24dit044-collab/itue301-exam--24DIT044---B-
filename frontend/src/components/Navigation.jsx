import { Link } from "react-router-dom";

// Navigation component with links to all three routes.
// Uses React Router's <Link> so navigation happens without a full page reload.
function Navigation() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/books">Books</Link>
      <Link to="/borrow">Borrow</Link>
    </nav>
  );
}

export default Navigation;
