import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Home from "./pages/Home";
import LoginAd from "./pages/LoginAd";
import UserManagement from "./pages/UserManagement";
import { AddUser } from "./components/AddUser";
import Update from "./components/Update.jsx";
import "./App.css";
import {Toaster} from "react-hot-toast"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login-ad" element={<LoginAd />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/user-management" element={<UserManagement />} />
        <Route path="/add-user" element={<AddUser />} />
        <Route path="/update-user/:id" element={<Update />} />
      </Routes>
    </Router>
  );
}

export default App;
