import React, { useEffect, useState } from "react";

function StudentPanel() {
  const [grades, setGrades] = useState({});
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("erpUsers")) || [];
    setStudents(users.filter((u) => u.role === "Student"));
    setGrades(JSON.parse(localStorage.getItem("grades")) || {});
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Student Dashboard</h2>
      <table border="1" style={{ margin: "20px auto", width: "60%" }}>
        <thead>
          <tr>
            <th>Student</th>
            <th>Email</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="3">No student records found</td>
            </tr>
          ) : (
            students.map((s, i) => (
              <tr key={i}>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{grades[s.email] || "Not assigned"}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentPanel;