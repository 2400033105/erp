import React from "react";

function UserTable({ users }) {
  return (
    <table border="1" style={{ margin: "20px auto", width: "80%" }}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Role</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>
        {users.length === 0 ? (
          <tr>
            <td colSpan="3">No users found</td>
          </tr>
        ) : (
          users.map((user, index) => (
            <tr key={index}>
              <td>{user.name}</td>
              <td>{user.role}</td>
              <td>{user.email}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default UserTable;