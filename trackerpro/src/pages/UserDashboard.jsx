import "./UserDashboard.css";
import Sidebar from "../components/Sidebaru";
import MostVisitedPieChart from "../components/MostVisitedPieChart";
import UserActivityTable from "../components/UserActivityTable";
import InteractionsPerDayChart from "../components/InteractionsPerDayChart";
import InteractionTypesDoughnutChart from "../components/InteractionTypesDoughnutChart";

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function UserDashboard() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [userId, setUserId] = useState(null);
  const [interactions, setInteractions] = useState([]);
  const [screenshots, setScreenshots] = useState([]);
  const [webHistory, setWebHistory] = useState([]);
  const [mostVisited, setMostVisited] = useState({ labels: [], values: [] });
  const [interactionsPerDay, setInteractionsPerDay] = useState({
    labels: [],
    values: [],
  });
  const [interactionsByType, setInteractionsByType] = useState({
    labels: [],
    values: [],
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setUsername(user.username);
      const cleanUserId = (user._id || user.id || "").trim();
      setUserId(cleanUserId);
    }
  }, []);

  useEffect(() => {
    if (!userId) return;

    axios
      .get(`http://localhost:5000/api/interactions/user/${userId}/types`)
      .then((res) => setInteractionsByType(res.data))
      .catch((err) => console.error("Erreur interactions par type:", err));
  }, [userId]);

  useEffect(() => {
    if (!userId) return;

    axios
      .get(`http://localhost:5000/api/interactions/user/${userId}/per-day`)
      .then((res) => setInteractionsPerDay(res.data))
      .catch((err) => console.error("Erreur interactions par jour:", err));
  }, [userId]);

  useEffect(() => {
    if (!userId) return;

    axios
      .get(`http://localhost:5000/api/interactions/user/${userId}`)
      .then((res) => setInteractions(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error("Erreur interactions:", err));

    axios
      .get(`http://localhost:5000/api/screenshots/user/${userId}`)
      .then((res) => setScreenshots(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error("Erreur screenshots:", err));

    axios
      .get(`http://localhost:5000/api/history/user/${userId}`)
      .then((res) => setWebHistory(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error("Erreur web history:", err));

    axios
      .get(`http://localhost:5000/api/history/most-visited/${userId}`)
      .then((res) => setMostVisited(res.data))
      .catch(() => setMostVisited({ labels: [], values: [] }));
  }, [userId]);

  const handleDisconnect = (e) => {
    e.preventDefault();
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="user-layout">
      <Sidebar />
      <div className="user-main">
        <header className="user-header">
          <h1>User Dashboard</h1>
        </header>

        <div className="user-top-section">
          <div className="user-profile-card">
            <img
              src="https://cdn-icons-png.flaticon.com/128/6997/6997662.png"
              alt="avatar"
              className="user-avatar"
            />
            <div className="user-name">{username || "User name"}</div>
            <p><span className="username-highlight">{username || "User"}</span> is a software engineering student focused on developing innovative web and AI applications.</p>
            <div className="user-welcome-banner">
  <div className="welcome-text">
    <h2>It’s Good to have you back <span className="username-highlight">{username || "User"}</span>!</h2>
    <p>
      Welcome to your dashboard. Here you can view your recent activities and  check your statistics.
    </p>
    <p> <strong>Today Activity!</strong></p>
    <div className="progress-bar-wrapper">
      
      <div className="progress-bar" style={{ width: "80%" }}></div>
      
    </div>
  </div>
</div>

            <a href="#" className="user-disconnect" onClick={handleDisconnect}>
              Disconnect
            </a>
          </div>

          <div className="user-charts-grid">
            <div className="user-chart-card">
              <InteractionTypesDoughnutChart data={interactionsByType} />
            </div>
            <div className="user-chart-card">
              <MostVisitedPieChart
                data={mostVisited}
                title="Sites les plus visités"
              />
            </div>
            <div className="user-chart-cardd">
              <InteractionsPerDayChart data={interactionsPerDay} />
            </div>
          </div>
        </div>

        <div className="user-table-section">
          <UserActivityTable
            interactions={interactions}
            screenshots={screenshots}
            webHistory={webHistory}
          />
        </div>
      </div>
    </div>
  );
}
