import React from "react";

export default function UsersTable({ users }) {
  // Filtrer pour ne garder que les utilisateurs "user"
  const filteredUsers = users.filter((u) => u.role !== "admin");

  return (
    <div className="userTable">
      <table className="table table-bordered">
        <thead>
          <tr>
            <th scope="col">id</th>
            <th scope="col">username</th>
            <th scope="col">role</th>
            <th scope="col">createdAt</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map((u) => (
            <tr key={u._id}>
              <td>{u._id}</td>
              <td>{u.username}</td>
              <td>{u.role}</td>
              <td>
                {u.createdAt ? new Date(u.createdAt).toLocaleString() : ""}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
