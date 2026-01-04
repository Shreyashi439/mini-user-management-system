import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(""); // ✅ Added success state
  const [loading, setLoading] = useState(false); // ✅ Added loading state

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(""); // clear previous success

    if (!email || !password) {
      return setError("Email and password are required");
    }

    try {
      setLoading(true); // ✅ start loading
      await login(email, password);
      setSuccess("Login successful"); // ✅ set success message
      navigate("/dashboard");
    } finally {
      setLoading(false); // ✅ stop loading
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>} {/* ✅ show success */}

      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button disabled={loading}>
        {loading ? "Logging in..." : "Login"} {/* ✅ Disable + text */}
      </button>
    </form>
  );
}
