const Job = require('../models/Job');
exports.createJob = async (req,res) => {
  try{
    const job = await Job.create({ ...req.body, seller: req.user._id });
    res.json(job);
  }catch(err){ res.status(500).json({ message: err.message }); }
};
exports.getJobs = async (req,res) => {
  const jobs = await Job.find().populate('seller','name email');
  res.json(jobs);
};
exports.getJob = async (req,res) => {
  const job = await Job.findById(req.params.id).populate('seller','name email');
  res.json(job);
};
exports.updateJob = async (req,res) => {
  const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(job);
};
exports.deleteJob = async (req,res) => {
  await Job.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};
