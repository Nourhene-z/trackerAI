import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddUser.css";

export const AddUser = () => {
  const initialUser = {
    username: "",
    password: "",
  };

  const [user, setUser] = useState(initialUser);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const submitForm = async (e) => {
    e.preventDefault();

    // Validation username
    if (!user.username.trim()) {
      setError("Username cannot be empty");
      return;
    }
    if (user.username.length < 3) {
      setError("Username must be at least 3 characters long");
      return;
    }

    // Validation password
    if (user.password.length < 8) {
      setError("Password must be at least 8 characters long");
      return;
    }

    setError("");

    try {
      await axios.post("http://localhost:5000/api/register", {
        username: user.username,
        password: user.password,
      });
      console.log("User created successfully");
      navigate("/user-management");
    } catch (error) {
      console.log(error);
      setError("Failed to create user");
    }
  };

  return (
    <div className="AddUser">
      <Link to="/user-management" type="button" className="btn btn-secondary">
        <i className="fa-solid fa-backward"></i> back
      </Link>
      <h3>Add New User</h3>
      <form className="AddUserForm" onSubmit={submitForm}>
        <div className="InputGroup">
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            name="username"
            autoComplete="off"
            placeholder="Enter username"
            value={user.username}
            onChange={inputHandler}
          />
        </div>
        <div className="InputGroup">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            autoComplete="off"
            placeholder="Enter password"
            value={user.password}
            onChange={inputHandler}
          />
        </div>
        {error && (
          <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>
        )}
        <div className="InputGroup">
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};
