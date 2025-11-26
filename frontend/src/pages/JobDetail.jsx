import React, {useEffect, useState} from 'react';
import { useParams } from 'react-router-dom';
import http from '../api/http';

export default function JobDetail(){
  const { id } = useParams();
  const [job,setJob] = useState(null);
  useEffect(()=>{ http.get(`/jobs/${id}`).then(r=>setJob(r.data)).catch(()=>{}); },[id]);
  const handleApply = async (e)=>{
    e.preventDefault();
    const form = new FormData(e.target);
    form.append('jobId', id);
    await http.post('/apps/apply', form, { headers: { 'Content-Type': 'multipart/form-data' } });
    alert('Applied');
  }
  if(!job) return <div>Loading...</div>
  return (
    <div>
      <h2>{job.title}</h2>
      <p>{job.description}</p>
      <form onSubmit={handleApply}>
        <input type='file' name='resume' required />
        <br/>
        <textarea name='coverLetter' placeholder='Cover letter' />
        <br/>
        <button>Apply</button>
      </form>
    </div>
  )
}
