const Application = require('../models/Application');
exports.apply = async (req,res) => {
  try{
    const app = await Application.create({ job: req.body.jobId, applicant: req.user._id, coverLetter: req.body.coverLetter });
    res.json(app);
  }catch(err){ res.status(500).json({ message: err.message }); }
};
exports.getApplicationsForJob = async (req,res) => {
  const apps = await Application.find({ job: req.params.jobId }).populate('applicant','name email');
  res.json(apps);
};
