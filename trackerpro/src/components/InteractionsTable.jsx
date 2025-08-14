import React from "react";

export default function InteractionsTable({ data = [] }) {
  return (
    <div className="interactions-table">
      <table>
        <thead>
          <tr>
            <th>date</th>
            <th>user</th>
            <th>interaction</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx}>
              <td>{row.date}</td>
              <td>{row.user}</td>
              <td>{row.interaction}</td>
              <td></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
