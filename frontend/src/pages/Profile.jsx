import { useEffect, useState } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
  });
  const [message, setMessage] = useState(""); // ✅ message state

  const [passwords, setPasswords] = useState({
    oldPassword: "",
    newPassword: "",
  });

  useEffect(() => {
    if (user) {
      setForm({
        fullName: user.fullName,
        email: user.email,
      });
    }
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const res = await API.put("/users/update-profile", form);
    setMessage("Profile updated successfully"); // ✅ show message
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    await API.put("/users/change-password", passwords);
    alert("Password changed successfully"); // ✅ alert acceptable
    setPasswords({ oldPassword: "", newPassword: "" }); // ✅ reset fields
  };

  return (
    <div>
      <h2>My Profile</h2>

      <form onSubmit={handleUpdate}>
        <input
          placeholder="Full Name"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <button>Update Profile</button>
      </form>

      {message && <p style={{ color: "green" }}>{message}</p>} {/* ✅ display success */}

      <hr />

      <h3>Change Password</h3>

      <form onSubmit={handlePasswordChange}>
        <input
          type="password"
          placeholder="Old Password"
          value={passwords.oldPassword}
          onChange={(e) =>
            setPasswords({ ...passwords, oldPassword: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="New Password"
          value={passwords.newPassword}
          onChange={(e) =>
            setPasswords({ ...passwords, newPassword: e.target.value })
          }
        />

        <button>Change Password</button>
      </form>
    </div>
  );
}
