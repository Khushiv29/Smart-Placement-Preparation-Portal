import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Login() {
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      nav("/home"); // same navigation as before
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        backgroundImage:
          "url('https://t3.ftcdn.net/jpg/07/57/35/14/360_F_757351474_B51yF0npVDVFBuV3mJmAkp4NspMQbiDA.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          padding: "30px",
          width: "350px",
          borderRadius: "15px",
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          color: "white",
        }}
      >
        <h2 className="text-center mb-3">Login</h2>

        <input
          placeholder="Email"
          type="email"
          className="form-control my-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Password"
          type="password"
          className="form-control my-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="btn btn-primary w-100 mt-2"
          onClick={handleLogin}
        >
          Login
        </button>

        <p
          className="text-center mt-3"
          style={{ cursor: "pointer" }}
          onClick={() => nav("/signup")}
        >
          Create Account
        </p>
      </div>
    </div>
  );
}

export default Login;