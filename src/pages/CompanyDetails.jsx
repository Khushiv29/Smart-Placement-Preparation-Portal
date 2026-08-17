import { useParams } from "react-router-dom";
import companies from "../data/companies";

function CompanyDetails() {
  const { id } = useParams();

  const company = companies.find(
    (c) => c.id === Number(id)
  );

  if (!company) {
    return <h2>Company Not Found</h2>;
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e293b,#2563eb)",
        padding: "40px",
      }}
    >
      {/* Hero Section */}
      <div
        style={{
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(12px)",
          borderRadius: "25px",
          padding: "40px",
          color: "white",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            fontWeight: "bold",
          }}
        >
          🚀 {company.name}
        </h1>

        <p
          style={{
            fontSize: "18px",
            opacity: "0.9",
          }}
        >
          {company.description}
        </p>

        <a
          href={company.website}
          target="_blank"
          rel="noreferrer"
          className="btn btn-warning btn-lg mt-3"
        >
          Visit Official Website
        </a>
      </div>

      {/* Stats Cards */}
      <div className="row mt-5">
        <div className="col-md-4 mb-4">
          <div className="card shadow-lg border-0 h-100">
            <div className="card-body text-center">
              <h3>💰</h3>
              <h5>Package</h5>
              <p>{company.package}</p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow-lg border-0 h-100">
            <div className="card-body text-center">
              <h3>🎓</h3>
              <h5>Eligibility</h5>
              <p>{company.eligibility}</p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow-lg border-0 h-100">
            <div className="card-body text-center">
              <h3>📍</h3>
              <h5>Location</h5>
              <p>{company.location}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Overview */}
      <div className="card shadow-lg border-0 mt-4">
        <div className="card-body p-4">
          <h2>🏢 Company Overview</h2>
          <hr />

          <p>
            <strong>Founded:</strong>{" "}
            {company.founded}
          </p>

          <p>
            <strong>Founder(s):</strong>{" "}
            {company.founders}
          </p>

          <p>
            <strong>CEO:</strong>{" "}
            {company.ceo}
          </p>

          <p>
            <strong>Headquarters:</strong>{" "}
            {company.headquarters}
          </p>

          <p>
            <strong>Employees:</strong>{" "}
            {company.employees}
          </p>

          <p>
            <strong>Revenue:</strong>{" "}
            {company.revenue}
          </p>
        </div>
      </div>

      {/* Products */}
      <div className="card shadow-lg border-0 mt-4">
        <div className="card-body p-4">
          <h2>📦 Products & Services</h2>
          <hr />
          <p>{company.products}</p>
        </div>
      </div>

      {/* Skills */}
      <div className="card shadow-lg border-0 mt-4">
        <div className="card-body p-4">
          <h2>💻 Required Skills</h2>
          <hr />
          <p>{company.skills}</p>
        </div>
      </div>

      {/* Hiring */}
      <div className="card shadow-lg border-0 mt-4">
        <div className="card-body p-4">
          <h2>🚀 Hiring Process</h2>
          <hr />
          <p>{company.hiringProcess}</p>

          <div className="alert alert-success mt-3">
            <strong>Interview Rounds:</strong>{" "}
            {company.rounds}
          </div>
        </div>
      </div>

      {/* Culture */}
      <div className="card shadow-lg border-0 mt-4">
        <div className="card-body p-4">
          <h2>🌟 Work Culture</h2>
          <hr />
          <p>{company.workCulture}</p>
        </div>
      </div>

      {/* Footer */}
      <div
        className="text-center mt-5"
        style={{ color: "white" }}
      >
        <h4>
          Smart Preparation Portal ❤️
        </h4>
        <p>
          Explore top companies and prepare
          for placements.
        </p>
      </div>
    </div>
  );
}

export default CompanyDetails;