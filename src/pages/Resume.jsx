import { useState } from "react";

function Resume() {
  const [file, setFile] = useState(null);
  const [score, setScore] = useState(null);

  const strengths = [
    "Good Resume Format",
    "Projects Section Present",
    "Education Details Added",
    "Contact Information Available",
  ];

  const improvements = [
    "Add GitHub Profile",
    "Add LinkedIn Profile",
    "Add More Technical Skills",
    "Use Strong Action Verbs",
  ];

  const checkResume = () => {
    if (!file) {
      alert("Please upload a resume first!");
      return;
    }

    const atsScore = Math.floor(Math.random() * 31) + 70; // 70-100
    setScore(atsScore);

    localStorage.setItem("resumeScore", atsScore);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#667eea,#764ba2)",
        padding: "30px",
      }}
    >
      <div
        className="container"
        style={{
          maxWidth: "900px",
          background: "#fff",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        }}
      >
        <h1 className="text-center mb-4">
          📄 AI Resume Checker
        </h1>

        <div className="card shadow p-4 mb-4">
          <h4>Upload Resume</h4>

          <input
            type="file"
            className="form-control"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setFile(e.target.files[0])}
          />

          {file && (
            <p className="mt-3">
              <strong>Selected File:</strong> {file.name}
            </p>
          )}

          <button
            className="btn btn-primary mt-3"
            onClick={checkResume}
          >
            Analyze Resume
          </button>
        </div>

        {score !== null && (
          <>
            <div className="card shadow p-4 mb-4">
              <h3 className="text-center">
                ATS Score: {score}/100
              </h3>

              <div className="progress mt-3">
                <div
                  className="progress-bar progress-bar-striped progress-bar-animated"
                  style={{ width: `${score}%` }}
                >
                  {score}%
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6">
                <div className="card shadow p-3 h-100">
                  <h4 className="text-success">
                    ✅ Strengths
                  </h4>

                  <ul>
                    {strengths.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card shadow p-3 h-100">
                  <h4 className="text-danger">
                    ❌ Improvements
                  </h4>

                  <ul>
                    {improvements.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="card shadow p-4 mt-4">
              <h4>💡 Resume Tips</h4>

              <ul>
                <li>Add GitHub and LinkedIn links.</li>
                <li>Keep resume within 1 page.</li>
                <li>Add measurable project achievements.</li>
                <li>Use clean ATS-friendly formatting.</li>
                <li>Highlight technical skills clearly.</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Resume;