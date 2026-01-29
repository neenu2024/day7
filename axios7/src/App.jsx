import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleTimeString());

  
  const fetchJobs = async () => {
    try {
      
      const response = await fetch('https://hacker-news.firebaseio.com/v0/jobstories.json');
      if (!response.ok) throw new Error('Failed to fetch job IDs');
      
      const jobIds = await response.json();
      
      
      const jobDetailsPromises = jobIds.slice(0, 10).map(id =>
        fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`).then(res => res.json())
      );

      const jobResults = await Promise.all(jobDetailsPromises);
      
      setJobs(jobResults);
      setError(null);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    fetchJobs(); 
    const interval = setInterval(() => {
      console.log("Refreshing data...");
      fetchJobs();
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="container center">
        <div className="spinner"></div>
        <p>Fetching latest jobs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container center">
        <div className="error-box">
          <h2>⚠️ Error</h2>
          <p>{error}</p>
          <button className="btn" onClick={() => {setLoading(true); fetchJobs();}}>Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <h1>🚀 Tech Job Board</h1>
        <p>Last updated: {lastUpdated} (Auto-refreshes every 30s)</p>
      </header>

      <div className="job-grid">
        {jobs.map((job) => (
          <div key={job.id} className="job-card">
            <h3>{job.title}</h3>
            <p className="meta">Posted by: {job.by}</p>
            {job.url ? (
              <a href={job.url} target="_blank" rel="noreferrer" className="btn">View Posting</a>
            ) : (
              <p className="no-link">No external link available</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;