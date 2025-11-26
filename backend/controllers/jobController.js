const Job = require('../models/Job');
exports.createJob = async (req,res)=>{
  try{
    const job = new Job({ ...req.body, postedBy: req.user._id });
    await job.save();
    res.json(job);
  }catch(err){console.error(err); res.status(500).json({msg:'Server error'});}
};
exports.listJobs = async (req,res)=>{
  try{
    const { q, skills } = req.query;
    let filter = {};
    if(q) filter.$or = [{title: new RegExp(q,'i')},{description:new RegExp(q,'i')},{company:new RegExp(q,'i')}];
    if(skills) filter.skills = { $in: skills.split(',') };
    const jobs = await Job.find(filter).populate('postedBy','name company');
    res.json(jobs);
  }catch(err){console.error(err); res.status(500).json({msg:'Server error'});}
};
exports.getJob = async (req,res)=>{ try{ const job=await Job.findById(req.params.id); res.json(job);}catch(err){res.status(500).json({msg:'Server error'});} };
