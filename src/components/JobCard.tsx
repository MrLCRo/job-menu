import React from "react";

interface JobCardProps {
  title: string;
  hours: string;
  payment: string;
  isadvanced?: boolean;
  description: string;
}

const JobCard: React.FC<JobCardProps> = ({
  title,
  hours,
  payment,
  description,
}) => {
  return (
    <div className="job-card">
      <div className="info-row">
        <h2 className="job-title">{title}</h2>
        <span className="hours">{hours}</span>
        <span className="payment">{payment}</span>
      </div>
      <p>{description}</p>
      <button className="select-job">Angajeaza-te</button>
    </div>
  );
};

export default JobCard;
