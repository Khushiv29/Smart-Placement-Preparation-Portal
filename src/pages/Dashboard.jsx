import { auth } from "../firebase";

function Dashboard() {
  return (
    <div className="container mt-4">
      <h2>👋 Welcome</h2>
      <p>Email: {auth.currentUser?.email}</p>

      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card p-3 shadow">
            <h5>📄 Resume</h5>
            <p>Upload and manage your resume</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow">
            <h5>💼 Jobs</h5>
            <p>Find latest placement opportunities</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow">
            <h5>📊 Status</h5>
            <p>Track your applications</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;