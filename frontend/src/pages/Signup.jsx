import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  // ✅ Updated form state
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(""); // ✅ Added success state
  const [loading, setLoading] = useState(false); // ✅ Added loading state

  // ✅ Updated submit logic with validation + loading + success
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(""); // clear previous success

    const { fullName, email, password, confirmPassword } = form;

    if (!fullName || !email || !password || !confirmPassword) {
      return setError("All fields are required");
    }

    if (password !== confirmPassword) {
      return setError("Passwords do not match");
    }

    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)) {
      return setError(
        "Password must be 8 characters, include uppercase, lowercase, and number"
      );
    }

    try {
      setLoading(true); // ✅ start loading
      await signup(form);
      setSuccess("Account created successfully"); // ✅ set success message
      navigate("/dashboard");
    } finally {
      setLoading(false); // ✅ stop loading
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Signup</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>} {/* ✅ show success */}

      <input
        placeholder="Full Name"
        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
      />
      <input
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <input
        type="password"
        placeholder="Confirm Password"
        onChange={(e) =>
          setForm({ ...form, confirmPassword: e.target.value })
        }
      />

      <button disabled={loading}>
        {loading ? "Creating account..." : "Signup"} {/* ✅ Disabled + text */}
      </button>
    </form>
  );
}
