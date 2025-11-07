import React, { useState, useEffect } from "react";
import UserTable from "./UserTable";

function AdminPanel() {
  const [users, setUsers] = useState(() => {
    const stored = localStorage.getItem("erpUsers");
    return stored ? JSON.parse(stored) : [];
  });

  const [form, setForm] = useState({ name: "", role: "", email: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newUsers = [...users, form];
    setUsers(newUsers);
    localStorage.setItem("erpUsers", JSON.stringify(newUsers));
    setForm({ name: "", role: "", email: "" });
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Admin Dashboard</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          required
        >
          <option value="">Select Role</option>
          <option value="Teacher">Teacher</option>
          <option value="Student">Student</option>
        </select>
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <button type="submit">Add User</button>
      </form>

      <UserTable users={users} />
    </div>
  );
}

export default AdminPanel;