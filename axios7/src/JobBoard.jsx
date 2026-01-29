import React, { useState, useEffect } from 'react';
import './JobBoard.css'; 

const JobBoard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  const fetchJobs = async () => {
    try {
      
      const response = await fetch('https://remotive.com/api/remote-jobs?limit=10');
      
      if (!response.ok) {
        throw new Error('Failed to fetch job data. Please try again later.');
      }

      const data = await response.json();
      setJobs(data.jobs);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();

    const interval = setInterval(() => {
      console.log("Auto-refreshing jobs...");
      fetchJobs();
    }, 60000); 

    return () => clearInterval(interval);
  }, []);
  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <p>Searching for the best jobs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-ui">
        <h3>Oops! Something went wrong</h3>
        <p>{error}</p>
        <button onClick={fetchJobs}>Retry Now</button>
      </div>
    );
  }

  return (
    <div className="job-container">
      <header>
        <h1>Remote Jobs Board</h1>
        <p className="refresh-note">Auto-refreshes every minute</p>
      </header>

      <div className="job-list">
        {jobs.map((job) => (
          <div key={job.id} className="job-card">
            <div className="job-header">
              <img src={job.company_logo} alt={job.company_name} className="logo" />
              <div>
                <h2>{job.title}</h2>
                <p className="company">{job.company_name} • {job.job_type}</p>
              </div>
            </div>
            <p className="category">Category: {job.category}</p>
            <a href={job.url} target="_blank" rel="noreferrer" className="apply-btn">
              View Details
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobBoard;