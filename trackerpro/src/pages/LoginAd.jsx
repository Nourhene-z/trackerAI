import { FaUser, FaLock } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import home from "../assets/home.png";
import "./Login.css";
import { useState } from "react";
import axios from "axios";

const LoginAd = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // message d'erreur

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation locale avant appel API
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

    setError(""); // efface les erreurs

    try {
      const response = await axios.post("http://localhost:5000/api/login", {
        username,
        password,
      });

      // Sauvegarder token et infos user
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      // Vérifier si c'est bien un admin
      if (response.data.user.role !== "admin") {
        setError("Accès refusé : vous n'êtes pas administrateur.");
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        return;
      }

      // Redirection
      navigate("/admin-dashboard");
    } catch (error) {
      setError(error.response?.data?.message || "Erreur de connexion");
    }
  };

  return (
    <div className="login-bg">
      <Link to="/" className="login-home-icon">
        <img src={home} alt="Accueil" />
      </Link>
      <div className="login-container">
        <h2 className="login-title">Admin Login</h2>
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

          {/* Message d'erreur avec espace réservé */}
          <div
            className="error-message"
            style={{ minHeight: "1.2em", color: "red", marginBottom: "12px" }}
          >
            {error}
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginAd;
