import React, { useState, useEffect } from "react";

function TeacherPanel() {
  const [students, setStudents] = useState(() => {
    const allUsers = JSON.parse(localStorage.getItem("erpUsers")) || [];
    return allUsers.filter((u) => u.role === "Student");
  });

  const [grades, setGrades] = useState({});

  const handleGradeChange = (email, grade) => {
    const updated = { ...grades, [email]: grade };
    setGrades(updated);
    localStorage.setItem("grades", JSON.stringify(updated));
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Teacher Dashboard</h2>
      {students.length === 0 ? (
        <p>No students available</p>
      ) : (
        <table border="1" style={{ margin: "20px auto", width: "60%" }}>
          <thead>
            <tr>
              <th>Student</th>
              <th>Email</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, i) => (
              <tr key={i}>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>
                  <input
                    type="text"
                    value={grades[s.email] || ""}
                    onChange={(e) => handleGradeChange(s.email, e.target.value)}
                    placeholder="Enter Grade"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TeacherPanel;