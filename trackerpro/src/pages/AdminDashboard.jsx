import "./AdminDashboard.css";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Filters from "../components/Filters";
import StatsSection from "../components/StatsSection";
import InteractionsTable from "../components/InteractionsTable";
import ExportCSVButton from "../components/ExportCSVButton";
import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [interactions, setInteractions] = useState([]);
  const [clickStats, setClickStats] = useState({ labels: [], values: [] });
  const [mostVisited, setMostVisited] = useState({ labels: [], values: [] });
  const [createdAtStats, setCreatedAtStats] = useState({ labels: [], values: [] });

  const [userInteractionsData, setUserInteractionsData] = useState({
    labels: [],
    values: [],
  });
  const [interactionTypesSummary, setInteractionTypesSummary] = useState({
    labels: [],
    values: [],
  });
  const [userMap, setUserMap] = useState({});
  const [filteredInteractions, setFilteredInteractions] = useState([]);
  const [interactionType, setInteractionType] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Charger les utilisateurs
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/getall")
      .then((res) => {
        const users = res.data;
        const map = {};
        users.forEach((u) => {
          map[u._id] = u.name || u.username || u.email || u._id;
        });
        setUserMap(map);
        setUsers(users);
      })
      .catch((err) => {
        console.error("Erreur lors de la récupération des utilisateurs:", err);
      });
  }, []);

  // Charger les interactions une fois userMap prêt
  useEffect(() => {
    if (Object.keys(userMap).length === 0) return;

    axios
      .get("http://localhost:5000/api/interactions")
      .then((res) => {
        const data = res.data;
        const mappedData = data.map((item) => {
          const createdAtObj = item.createdAt ? new Date(item.createdAt) : null;
          return {
            date: createdAtObj
              ? createdAtObj.toLocaleString("fr-FR", { hour12: false })
              : "",
            dateRaw: createdAtObj,
            dateOnly: createdAtObj
              ? createdAtObj.toISOString().slice(0, 10)
              : "",
            user: userMap[item.userId] || item.userId || "",
            interaction: item.type,
          };
        });

        setInteractions(mappedData);
        setFilteredInteractions(mappedData);

        // Répartition des types d'interaction
        const typeSummary = {};
        mappedData.forEach((item) => {
          typeSummary[item.interaction] =
            (typeSummary[item.interaction] || 0) + 1;
        });
        setInteractionTypesSummary({
          labels: Object.keys(typeSummary),
          values: Object.values(typeSummary),
        });

        console.log("MAPPED DATA:", mappedData);
      })
      .catch((err) => {
        console.error("Erreur lors de la récupération des interactions:", err);
      });

    axios
      .get("http://localhost:5000/api/interactions/stats/clicks-per-day")
      .then((res) => {
        setClickStats({
          labels: res.data.labels || [],
          values: res.data.values || [],
        });
      })
      .catch((err) => {
        console.error("Erreur clics par jour:", err);
      });

    axios
      .get("http://localhost:5000/api/history/most-visited")
      .then((res) => {
        setMostVisited({
          labels: res.data.labels || [],
          values: res.data.values || [],
        });
      })
      .catch((err) => {
        console.error("Erreur sites visités:", err);
      });

    axios
      .get("/api/interactions/stats/user-interactions")
      .then((res) => {
        setUserInteractionsData({
          labels: res.data.labels || [],
          values: res.data.values || [],
        });
      })
      .catch((err) => {
        console.error("Erreur stats utilisateurs:", err);
      });
  }, [userMap]);

  const handleFilter = () => {
    let filtered = [...interactions];

    if (fromDate) {
      filtered = filtered.filter((item) => item.dateOnly >= fromDate);
    }
    if (toDate) {
      filtered = filtered.filter((item) => item.dateOnly <= toDate);
    }
    if (interactionType && interactionType !== "All") {
      filtered = filtered.filter(
        (item) => item.interaction === interactionType
      );
    }

    setFilteredInteractions(filtered);
  };
useEffect(() => {
  axios.get("/api/interactions-per-created-date")
    .then((res) => {
      setCreatedAtStats(res.data); // <- correction ici
    })
    .catch((err) => console.error(err));
}, []);



  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-main">
        <Header />
        <main className="admin-content">
          <Filters
            fromDate={fromDate}
            toDate={toDate}
            interactionType={interactionType}
            onFromDateChange={setFromDate}
            onToDateChange={setToDate}
            onInteractionTypeChange={setInteractionType}
            onFilter={handleFilter}
          />
          <StatsSection
            clickStats={clickStats}
            userInteractionsData={userInteractionsData}
            mostVisited={mostVisited}
            interactionTypesSummary={interactionTypesSummary}
            createdAtStats={createdAtStats} 
          />

          <InteractionsTable data={filteredInteractions} />
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <ExportCSVButton
              data={filteredInteractions}
              filename="interactions.csv"
              headers={["date", "user", "interaction"]}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
