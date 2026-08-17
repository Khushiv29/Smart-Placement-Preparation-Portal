import { useEffect, useState } from "react";
import { auth } from "../firebase";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        console.log("Current User:", currentUser);
        setUser(currentUser);
      }
    );

    return () => unsubscribe();
  }, []);

  const aptitude =
    localStorage.getItem("aptitudeScore") || 0;

  const hr =
    localStorage.getItem("hrScore") || 0;

  const coding =
    localStorage.getItem("codingScore") || 0;

  const resume =
    localStorage.getItem("resumeScore") || 0;

  const total =
    Number(aptitude) +
    Number(hr) +
    Number(coding) +
    Number(resume);

  const handleLogout = async () => {
    try {
      // Reset scores
      localStorage.removeItem("aptitudeScore");
      localStorage.removeItem("hrScore");
      localStorage.removeItem("codingScore");
      localStorage.removeItem("resumeScore");

      await signOut(auth);

      alert("Logout Successful");

      navigate("/login");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #667eea, #764ba2)",
        padding: "20px",
      }}
    >
      <div
        className="container"
        style={{
          maxWidth: "900px",
          background: "white",
          borderRadius: "20px",
          padding: "25px",
          boxShadow:
            "0 10px 30px rgba(0,0,0,0.2)",
        }}
      >
        <div className="text-center">
          <h2 className="mt-3">
            {user?.email || "User"}
          </h2>

          <p className="text-muted">
            Smart Preparation Portal Member
          </p>
        </div>

        <hr />

        <div className="row">
          <div className="col-md-6">
            <h4>👤 User Details</h4>

            <p>
              <strong>Email:</strong>
              <br />
              {user?.email || "Not Available"}
            </p>

            <p>
              <strong>User ID:</strong>
              <br />
              {user?.uid || "Not Available"}
            </p>

            <p>
              <strong>Email Verified:</strong>
              <br />
              {user?.emailVerified
                ? "Yes"
                : "No"}
            </p>
          </div>

          <div className="col-md-6">
            <h4>📊 Test Performance</h4>

            <p>
              📈 Aptitude Score: {aptitude}
            </p>

            <p>🎤 HR Score: {hr}</p>

            <p>
              💻 Coding Score: {coding}
            </p>

            <p>
              📄 Resume Score: {resume}
            </p>

            <p>
              🏆 Total Score:{" "}
              <strong>{total}</strong>
            </p>
          </div>
        </div>

        <hr />

        <h4>🚀 Progress</h4>

        <div className="progress mb-4">
          <div
            className="progress-bar progress-bar-striped progress-bar-animated"
            role="progressbar"
            style={{
              width: `${Math.min(
                total,
                100
              )}%`,
            }}
          >
            {Math.min(total, 100)}%
          </div>
        </div>

        <div className="text-center">
          <button
            className="btn btn-danger btn-lg"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;