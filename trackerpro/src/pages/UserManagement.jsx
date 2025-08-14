import React, { useEffect, useState } from "react";
import "./UserManagement.css";
import axios from "axios";
import { Link } from "react-router-dom";

const UserManagement = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/getall");
        setUsers(response.data); // correction ici
      } catch (error) {
        console.log("error while fetching data", error);
      }
    };
    fetchData(); // correction ici
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`http://localhost:5000/api/${id}`);
        setUsers(users.filter((user) => user._id !== id));
      } catch (error) {
        console.log("Error deleting user", error);
      }
    }
  };

  return (
    <div className="userTable">
      <div className="back">
        {" "}
        <Link to="/admin-dashboard" type="button" className="back-button">
          <i className="fa-solid fa-backward"></i> back
        </Link>
      </div>
      <button>
        <Link to="/add-user" type="button" className="btn btn-primary">
          Add User <i className="fa-solid fa-user-plus"></i>
        </Link>
      </button>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Username</th>
            <th scope="col">Role</th>
            <th scope="col">Created At</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((userModel, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{userModel.username}</td>
              <td>{userModel.role}</td>
              <td>{new Date(userModel.createdAt).toLocaleString()}</td>
              <td className="actionButtons">
                <Link
                  to={`/update-user/${userModel._id}`}
                  className="btn btn-info"
                  style={{ marginRight: "10px" }}
                >
                  <i className="fa-solid fa-pen-to-square"></i>
                </Link>
                <Link
                  className="btn btn-danger"
                  onClick={() => handleDelete(userModel._id)}
                >
                  <i className="fa-solid fa-trash"></i>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserManagement;
