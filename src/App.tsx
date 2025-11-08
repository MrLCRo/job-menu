import React, { useState } from "react";
import "./App.css";
import JobCard from "./components/JobCard";
import jobsData from "./components/jobsData";

const App: React.FC = () => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const filteredJobs = jobsData.filter((job) =>
    showAdvanced ? job.isadvanced === true : job.isadvanced === false
  );

  return (
    <div className="job-menu">
      <header className="job-header">
        <div className="logo-section">
          <div className="logo-icon">
            <img src="/src/assets/icons/Primary.png" alt="Logo" />
          </div>
          <div>
            <h1>Fortele de munca</h1>
            <p>Angajeaza-te ca banii nu cad din cer</p>
          </div>
        </div>

        <div className="switch-buttons">
          <button
            className={`beginner ${!showAdvanced ? "active" : ""}`}
            onClick={() => setShowAdvanced(false)}
          >
            Incepator
          </button>
          <button
            className={`advanced ${showAdvanced ? "active" : ""}`}
            onClick={() => setShowAdvanced(true)}
          >
            Avansat
          </button>
        </div>
      </header>

      <div className="job-grid">
        {filteredJobs.map((job, index) => (
          <JobCard
            key={index}
            title={job.title}
            hours={job.hours}
            payment={job.payment}
            description={job.description}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
