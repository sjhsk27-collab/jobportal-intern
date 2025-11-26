import React, {useEffect, useState} from 'react';
import http from '../api/http';
import { Link } from 'react-router-dom';

export default function JobList(){
  const [jobs,setJobs] = useState([]);
  useEffect(()=>{ http.get('/jobs').then(r=>setJobs(r.data)).catch(()=>{}); },[]);
  return (
    <div>
      <h2>Jobs</h2>
      {jobs.map(j=> (
        <div key={j._id} style={{border:'1px solid #ddd',padding:12,margin:8}}>
          <h3>{j.title}</h3>
          <p>{j.company} • {j.location}</p>
          <Link to={`/jobs/${j._id}`}>View</Link>
        </div>
      ))}
    </div>
  );
}
