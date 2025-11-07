import React, { useState } from "react";
import AdminPanel from "./components/AdminPanel";
import TeacherPanel from "./components/TeacherPanel";
import StudentPanel from "./components/StudentPanel";

function App() {
  const [role, setRole] = useState("Admin");

  return (
    <div style={{ textAlign: "center", fontFamily: "Poppins, sans-serif" }}>
      <h1>Educational ERP System (Frontend Only)</h1>

      <div>
        <label>Select Role: </label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="Admin">Admin</option>
          <option value="Teacher">Teacher</option>
          <option value="Student">Student</option>
        </select>
      </div>

      <div style={{ marginTop: "30px" }}>
        {role === "Admin" && <AdminPanel />}
        {role === "Teacher" && <TeacherPanel />}
        {role === "Student" && <StudentPanel />}
      </div>
    </div>
  );
}

export default App;