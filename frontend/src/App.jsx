import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import JobList from './pages/JobList';
import JobDetail from './pages/JobDetail';

export default function App(){
  return (
    <BrowserRouter>
      <div style={{padding:20}}>
        <h1>Job Portal</h1>
        <nav><Link to='/jobs'>Jobs</Link></nav>
        <Routes>
          <Route path='/jobs' element={<JobList/>} />
          <Route path='/jobs/:id' element={<JobDetail/>} />
          <Route path='/' element={<div>Welcome to Job Portal</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
