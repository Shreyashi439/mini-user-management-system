import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <nav>
      <span>
        👤 {user.fullName} ({user.role})
      </span>

      {" | "}

      <Link to="/dashboard">Dashboard</Link>{" | "}
      <Link to="/profile">Profile</Link>

      {user.role === "admin" && (
        <>
          {" | "}
          <Link to="/admin">Admin</Link>
        </>
      )}

      {" | "}
      <button onClick={logout}>Logout</button>
    </nav>
  );
}
