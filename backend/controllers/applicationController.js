const Application = require('../models/Application');
exports.apply = async (req,res)=>{
  try{
    const { jobId, coverLetter } = req.body;
    const app = new Application({ job: jobId, candidate: req.user._id, resumeUrl: req.file?.path, coverLetter });
    await app.save();
    res.json(app);
  }catch(err){console.error(err); res.status(500).json({msg:'Server error'});}
};
exports.listApplicationsForJob = async (req,res)=>{
  try{
    const apps = await Application.find({ job: req.params.jobId }).populate('candidate','name email skills');
    res.json(apps);
  }catch(err){console.error(err); res.status(500).json({msg:'Server error'});}
};
