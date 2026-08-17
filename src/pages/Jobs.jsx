import { useState, useEffect } from "react";
import { auth } from "../firebase";
import {
  getFirestore,
  collection,
  addDoc,
  query,
  where,
  getDocs,
} from "firebase/firestore";

const db = getFirestore();

function Jobs() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [appliedJobs, setAppliedJobs] = useState([]);

  const jobs = [
    {
      id: "1",
      title: "Frontend Developer Intern",
      company: "Google",
      location: "Remote",
      type: "Internship",
    },
    {
      id: "2",
      title: "React Developer",
      company: "Microsoft",
      location: "Bangalore",
      type: "Full Time",
    },
    {
      id: "3",
      title: "Full Stack Developer",
      company: "Amazon",
      location: "Hyderabad",
      type: "Full Time",
    },
    {
      id: "4",
      title: "UI/UX Designer",
      company: "Startup",
      location: "Remote",
      type: "Internship",
    },
  ];

  // 🔥 Load already applied jobs
  useEffect(() => {
    const fetchApplied = async () => {
      if (!auth.currentUser) return;

      const q = query(
        collection(db, "applications"),
        where("userId", "==", auth.currentUser.uid)
      );

      const snapshot = await getDocs(q);
      const applied = snapshot.docs.map((doc) => doc.data().jobId);

      setAppliedJobs(applied);
    };

    fetchApplied();
  }, []);

  // 🔥 Apply function (Firebase save)
  const handleApply = async (job) => {
    if (!auth.currentUser) {
      alert("Please login first");
      return;
    }

    const jobKey = auth.currentUser.uid + "_" + job.id;

    if (appliedJobs.includes(job.id)) {
      alert("Already Applied!");
      return;
    }

    try {
      await addDoc(collection(db, "applications"), {
        userId: auth.currentUser.uid,
        jobId: job.id,
        title: job.title,
        company: job.company,
        status: "applied",
      });

      setAppliedJobs([...appliedJobs, job.id]);

      alert(`Applied for ${job.title}`);
    } catch (error) {
      console.log(error.message);
    }
  };

  // 🔍 Filter logic
  const filteredJobs = jobs.filter((job) => {
    const matchSearch =
      job.title.toLowerCase().includes(search.toLowerCase());

    const matchFilter = filter === "All" || job.type === filter;

    return matchSearch && matchFilter;
  });

  return (
    <div className="container mt-4">
      <h2>💼 Latest Jobs</h2>

      {/* 🔍 Search */}
      <input
        type="text"
        className="form-control mt-3"
        placeholder="Search jobs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🎯 Filter */}
      <select
        className="form-control mt-2"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Internship">Internship</option>
        <option value="Full Time">Full Time</option>
      </select>

      {/* 💼 Job Cards */}
      <div className="row mt-4">
        {filteredJobs.map((job) => (
          <div className="col-md-6 col-lg-4" key={job.id}>
            <div className="card p-3 shadow mb-3">

              <h5>{job.title}</h5>
              <p>🏢 {job.company}</p>
              <p>📍 {job.location}</p>
              <p>🧾 {job.type}</p>

              <button
                className="btn btn-primary"
                disabled={appliedJobs.includes(job.id)}
                onClick={() => handleApply(job)}
              >
                {appliedJobs.includes(job.id)
                  ? "Applied ✔"
                  : "Apply Now"}
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Jobs;