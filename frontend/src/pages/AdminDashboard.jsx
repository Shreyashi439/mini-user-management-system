import { useEffect, useState } from "react";
import API from "../services/api";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loadingId, setLoadingId] = useState(null); // ✅ Added loadingId state
  const [message, setMessage] = useState(""); // ✅ Added success message state

  const fetchUsers = async () => {
    const res = await API.get(`/users/all?page=${page}&limit=5`);
    setUsers(res.data.users);
    setTotalPages(res.data.totalPages);
  };

  // ✅ Updated: confirmation + loadingId + success message
  const updateStatus = async (id, status) => {
    const action = status === "active" ? "activate" : "deactivate";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} this user?`
    );

    if (!confirmed) return;

    try {
      setLoadingId(id); // ✅ start loading for this user
      await API.put(`/users/status/${id}`, { status });
      setMessage("User status updated successfully"); // ✅ set success message
    } finally {
      setLoadingId(null); // ✅ stop loading
      fetchUsers(); // refresh list
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page]);

  return (
    <div>
      <h2>Admin Dashboard</h2>

      {/* ✅ Show success message */}
      {message && <p style={{ color: "green" }}>{message}</p>}

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users
            .filter((u) => u.role !== "admin")
            .map((u) => (
              <tr key={u._id}>
                <td>{u.fullName}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{u.status}</td>
                <td>
                  {u.status === "active" ? (
                    <button
                      disabled={loadingId === u._id} // ✅ disable while processing
                      onClick={() => updateStatus(u._id, "inactive")}
                    >
                      {loadingId === u._id ? "Processing..." : "Deactivate"} {/* ✅ conditional text */}
                    </button>
                  ) : (
                    <button
                      disabled={loadingId === u._id} // ✅ disable while processing
                      onClick={() => updateStatus(u._id, "active")}
                    >
                      {loadingId === u._id ? "Processing..." : "Activate"} {/* ✅ conditional text */}
                    </button>
                  )}
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      <br />

      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Prev
      </button>

      <span>
        {" "}
        Page {page} of {totalPages}{" "}
      </span>

      <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
        Next
      </button>
    </div>
  );
}
