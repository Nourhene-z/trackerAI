import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./update.css";

const Update = () => {
  const { id } = useParams();
  const [user, setUser] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Charger les infos actuelles de l'utilisateur
    axios
      .get(`http://localhost:5000/api/users/${id}`)
      .then((res) => setUser({ username: res.data.username, password: "" }))
      .catch((err) => console.log(err));
  }, [id]);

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

    // Validation password (si le champ est rempli)
    if (user.password && user.password.length < 8) {
      setError("Password must be at least 8 characters long");
      return;
    }

    setError("");

    try {
      // Si le password est vide, on n’envoie que le username (optionnel selon backend)
      const payload = user.password
        ? { username: user.username, password: user.password }
        : { username: user.username };

      await axios.put(`http://localhost:5000/api/${id}`, payload);
      navigate("/user-management");
    } catch (err) {
      console.log(err);
      setError("Failed to update user");
    }
  };

  return (
    <div className="Update">
      <Link to="/user-management" type="button" className="btn btn-secondary">
        <i className="fa-solid fa-backward"></i> back
      </Link>
      <h3>Update User</h3>
      <form className="UpdateForm" onSubmit={submitForm}>
        <div className="InputGroup">
          <label htmlFor="username">New Username:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={user.username}
            onChange={inputHandler}
            autoComplete="off"
            placeholder="Enter username"
          />
        </div>
        <div className="InputGroup">
          <label htmlFor="password">New Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={user.password}
            onChange={inputHandler}
            autoComplete="off"
            placeholder="Enter new password"
          />
          <small style={{ fontSize: "0.8rem", color: "#666" }}>
            Leave empty to keep current password
          </small>
        </div>
        {error && (
          <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>
        )}
        <div className="InputGroup">
          <button type="submit" className="btn btn-primary">
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default Update;
