import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle, FaHome, FaArrowLeft } from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-dark bg-dark px-3 d-flex justify-content-between align-items-center">

      {/* 🔙 LEFT SIDE (BACK BUTTON) */}
      <div className="d-flex align-items-center gap-3">

        <FaArrowLeft
          size={20}
          color="white"
          style={{ cursor: "pointer" }}
          title="Go Back"
          onClick={() => {
            if (window.history.length > 1) {
              navigate(-1); // previous page
            } else {
              navigate("/home"); // fallback
            }
          }}
        />

        {/* 🏠 HOME ICON */}
        <FaHome
          size={22}
          color="white"
          style={{ cursor: "pointer" }}
          title="Home"
          onClick={() => navigate("/home")}
        />

      </div>

      {/* 🚀 LOGO */}
      <Link className="navbar-brand fw-bold" to="/home">
        🚀 SmartPrep
      </Link>

      {/* RIGHT SIDE NAV */}
      <div className="d-flex align-items-center gap-3">

        <Link className="nav-link text-white" to="/aptitude">
          Aptitude
        </Link>

        <Link className="nav-link text-white" to="/hr">
          HR
        </Link>

        <Link className="nav-link text-white" to="/coding">
          Coding
        </Link>

        <Link className="nav-link text-white" to="/resume">
          Resume
        </Link>
        <Link className="nav-link text-white" to="/companies">
           Companies
        </Link>

        

        {/* 👤 PROFILE ICON */}
        <FaUserCircle
          size={28}
          color="white"
          style={{ cursor: "pointer" }}
          title="Profile"
          onClick={() => navigate("/profile")}
        />

      </div>
    </nav>
  );
}

export default Navbar;