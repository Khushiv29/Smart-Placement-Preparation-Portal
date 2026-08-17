import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Loading() {
  const navigate = useNavigate();
  const [count, setCount] = useState(4);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev === 1) {
          clearInterval(interval);
          navigate("/login"); // redirect after 5 sec
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        backgroundImage:
          "url(https://png.pngtree.com/thumb_back/fh260/background/20250519/pngtree-blue-data-stream-network-background-for-abstract-digital-internet-or-information-image_17314803.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        position: "relative",
        color: "white",
        textAlign: "center",
      }}
    >
      {/* DARK OVERLAY */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: "100%",
          width: "100%",
          backgroundColor: "rgba(0,0,0,0.65)",
        }}
      ></div>

      {/* CONTENT */}
      <div style={{ zIndex: 1 }}>
        <h1
          style={{
            fontSize: "55px",
            fontWeight: "bold",
            letterSpacing: "2px",
          }}
        >
          Welcome to Smart Preparation Portal🚀
        </h1>

        

        <h2 style={{ marginTop: "25px", fontSize: "30px" }}>
          Loading... ⏳ {count}
        </h2>
      </div>
    </div>
  );
}

export default Loading;