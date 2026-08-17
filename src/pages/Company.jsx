import { useState } from "react";
import { useNavigate } from "react-router-dom";
import companies from "../data/companies";

function Company() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filtered = companies.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="container py-5"
      style={{ minHeight: "100vh" }}
    >
      {/* Heading */}
      <div className="text-center mb-5">
        <h1
          style={{
            fontSize: "3rem",
            fontWeight: "bold",
            color: "#2563eb",
          }}
        >
          🚀 Top CSE Companies
        </h1>

        <p
          style={{
            color: "#555",
            fontSize: "18px",
          }}
        >
          Explore Dream Companies & Placement Opportunities
        </p>
      </div>

      {/* Search Bar */}
      <div className="row justify-content-center mb-5">
        <div className="col-md-8">
          <input
            className="form-control form-control-lg shadow"
            placeholder="🔍 Search Company..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>
      </div>

      {/* Company Cards */}
      <div className="row">
        {filtered.map((company) => (
          <div
            className="col-lg-3 col-md-4 col-sm-6 mb-4"
            key={company.id}
          >
            <div
              className="card card-hover h-100 border-0 shadow"
              style={{
                borderRadius: "20px",
                cursor: "pointer",
              }}
              onClick={() =>
                navigate(`/company/${company.id}`)
              }
            >
              {/* Header */}
              <div
                style={{
                  background:
                    "linear-gradient(135deg,#2563eb,#7c3aed)",
                  color: "white",
                  padding: "20px",
                  borderTopLeftRadius: "20px",
                  borderTopRightRadius: "20px",
                }}
              >
                <h3>{company.name}</h3>
              </div>

              {/* Body */}
              <div className="card-body">
                <p>
                  <strong>💰 Package:</strong>{" "}
                  {company.package}
                </p>

                <p>
                  <strong>📍 Location:</strong>{" "}
                  {company.location}
                </p>

                <p>
                  <strong>🎓 Eligibility:</strong>{" "}
                  {company.eligibility}
                </p>

                <p>
                  <strong>💻 Skills:</strong>{" "}
                  {company.skills}
                </p>

                <p style={{ color: "#666" }}>
                  {company.description.substring(
                    0,
                    120
                  )}
                  ...
                </p>
              </div>

              {/* Footer */}
              <div className="card-footer bg-white border-0">
                <button className="btn btn-primary w-100">
                  View Details →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="text-center mt-5">
        <h4 style={{ color: "#2563eb" }}>
          Smart Preparation Portal ❤️
        </h4>

        <p style={{ color: "#666" }}>
          Discover Top Product Based &
          Service Based Companies
        </p>
      </div>
    </div>
  );
}

export default Company;