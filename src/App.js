import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";

// Pages
import Loading from "./pages/Loading";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";

import Aptitude from "./pages/Aptitude";
import HR from "./pages/HR";
import Coding from "./pages/Coding";
import Resume from "./pages/Resume";

import Company from "./pages/Company";
import CompanyDetails from "./pages/CompanyDetails";

import Profile from "./pages/Profile";

/* 🔥 Layout for Navbar control */
function Layout({ children }) {
  const location = useLocation();

  // Navbar hide on auth pages only
  const hideNavbar =
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <>
      {!hideNavbar && <Navbar />}
      {children}
    </>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>

      {/* 🚀 Loading overlay (safe, no route break) */}
      {loading && <Loading />}

      <Layout>

        <Routes>

          {/* 🔐 AUTH PAGES */}
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* 🏠 MAIN APP */}
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />

          {/* 📊 TEST PAGES */}
          <Route path="/aptitude" element={<Aptitude />} />
          <Route path="/hr" element={<HR />} />
          <Route path="/coding" element={<Coding />} />
          <Route path="/resume" element={<Resume />} />

          {/* 🏢 COMPANIES */} 
          <Route path="/companies" element={<Company />} />
          <Route path="/company/:id" element={<CompanyDetails />}/>


          {/* 👤 PROFILE */}
          <Route path="/profile" element={<Profile />} />

        </Routes>

      </Layout>

    </BrowserRouter>
  );
}

export default App;