import { Link } from "react-router-dom";

import logo from "../assets/En-tête__3_-removebg-preview.png";
import waveImage from "../assets/70ef7a75fa1169d13a81236790c2acbb-removebg-preview.png";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-bg-main">
      <div className="home-logo-bar">
        <img src={logo} alt="TrackerPro Logo" className="home-logo-img" />
      </div>
      <div className="home-center">
        <h1 className="home-title">welcome</h1>
        <div className="home-signin">sign in as</div>
        <div className="home-btns">
          <Link to="/login-ad">
            <button className="home-btn admin">Admin</button>
          </Link>
          <Link to="/login">
            <button className="home-btn user">User</button>
          </Link>
        </div>
      </div>
      <img src={waveImage} alt="" className="home-wave" />
    </div>
  );
};

export default Home;
