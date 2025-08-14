import { FaUser, FaLock } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import home from "../assets/home.png";
import "./Login.css";
import { useState } from "react";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // nouvel état erreur

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username.trim()) {
      setError("Le nom d'utilisateur est obligatoire.");
      return;
    }
    if (!password) {
      setError("Le mot de passe est obligatoire.");
      return;
    }
    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }

    setError(""); // reset erreur

    try {
      const response = await axios.post("http://localhost:5000/api/login", {
        username,
        password,
      });
      localStorage.setItem("user", JSON.stringify(response.data.user));
      navigate("/user-dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Identifiants incorrects.");
    }
  };

  return (
    <div className="login-bg">
      <Link to="/" className="login-home-icon">
        <img src={home} alt="" />
      </Link>
      <div className="login-container">
        <h2 className="login-title">User Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="login-input-group">
            <span className="login-icon user">
              <FaUser />
            </span>
            <input
              type="text"
              placeholder="Username"
              className="login-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="login-input-group">
            <input
              type="password"
              placeholder="Password"
              className="login-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span className="login-icon lock">
              <FaLock />
            </span>
          </div>

          {/* Message d'erreur */}
          {error && (
            <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>
          )}

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
