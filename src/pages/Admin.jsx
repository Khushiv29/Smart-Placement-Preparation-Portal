function Admin() {
  const aptitude = localStorage.getItem("aptitudeScore") || 0;
  const hr = localStorage.getItem("hrScore") || 0;
  const coding = localStorage.getItem("codingScore") || 0;

  const total = Number(aptitude) + Number(hr) + Number(coding);

  return (
    <div className="container text-center mt-5">
      <h2>🧑‍💼 Admin Dashboard</h2>

      <div className="card p-4 mt-3 shadow">

        <h4>📊 Student Report</h4>

        <p>📊 Aptitude: {aptitude}</p>
        <p>👨‍💼 HR: {hr}</p>
        <p>💻 Coding: {coding}</p>

        <hr />

        <h3>🎯 Total Score: {total}/300</h3>

        {total >= 150 ? (
          <h4 style={{ color: "green" }}>✅ Selected</h4>
        ) : (
          <h4 style={{ color: "red" }}>❌ Not Selected</h4>
        )}

      </div>
    </div>
  );
}

export default Admin;