import { useNavigate } from "react-router-dom";

function Home() {
  const nav = useNavigate();

  // 🔥 SCROLL FIX (100% WORKING)
  const scrollToTests = () => {
    const section = document.getElementById("tests");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div>

      {/* 🌟 HERO SECTION */}
      <div
        style={{
          height: "80vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
          textAlign: "center",
          color: "white",
        }}
      >

        {/* DARK OVERLAY */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.6)",
          }}
        ></div>

        {/* TEXT */}
        <div style={{ zIndex: 1 }}>

          <h1 style={{ fontSize: "55px", fontWeight: "bold" }}>
            🚀 Smart Preparation Portal
          </h1>

          <p style={{ fontSize: "20px", marginTop: "10px" }}>
            Crack Interviews • Practice Aptitude • Improve Coding Skills
          </p>

          {/* 🔥 GET STARTED BUTTON */}
          <button
            onClick={scrollToTests}
            style={{
              marginTop: "20px",
              padding: "12px 30px",
              fontSize: "18px",
              borderRadius: "8px",
              border: "none",
              background: "#00b894",
              color: "white",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) =>
              (e.target.style.transform = "scale(1.05)")
            }
            onMouseOut={(e) =>
              (e.target.style.transform = "scale(1)")
            }
          >
            Get Started ↓
          </button>

        </div>
      </div>

      {/* 📊 TEST SECTION (IMPORTANT ID = tests) */}
      <div
        id="tests"
        className="container text-center mt-5"
        style={{ paddingBottom: "50px" }}
      >

        <h2 style={{ marginBottom: "30px" }}>
          🎯 Select Your Test
        </h2>

        <div className="row g-4">

          {/* 📊 APTITUDE */}
          <div className="col-md-3">
            <div
              onClick={() => nav("/aptitude")}
              style={{
                background: "#00b894",
                color: "white",
                padding: "25px",
                borderRadius: "15px",
                cursor: "pointer",
                transition: "0.3s",
                boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              📊 Aptitude Test
              <p style={{ fontSize: "13px" }}>Reasoning + Maths</p>
            </div>
          </div>

          {/* 👨‍💼 HR */}
          <div className="col-md-3">
            <div
              onClick={() => nav("/hr")}
              style={{
                background: "#fdcb6e",
                color: "#000",
                padding: "25px",
                borderRadius: "15px",
                cursor: "pointer",
                transition: "0.3s",
                boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              👨‍💼 HR Test
              <p style={{ fontSize: "13px" }}>Interview Questions</p>
            </div>
          </div>

          {/* 💻 CODING */}
          <div className="col-md-3">
            <div
              onClick={() => nav("/coding")}
              style={{
                background: "#0984e3",
                color: "white",
                padding: "25px",
                borderRadius: "15px",
                cursor: "pointer",
                transition: "0.3s",
                boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              💻 Coding Test
              <p style={{ fontSize: "13px" }}>Logic + Programming</p>
            </div>
          </div>

          {/* 📄 RESUME */}
          <div className="col-md-3">
            <div
              onClick={() => nav("/resume")}
              style={{
                background: "#6c5ce7",
                color: "white",
                padding: "25px",
                borderRadius: "15px",
                cursor: "pointer",
                transition: "0.3s",
                boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              📄 Resume Check
              <p style={{ fontSize: "13px" }}>Upload & Score</p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Home;