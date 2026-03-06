const Issue = require('../models/Issue');
const Asset = require('../models/Asset');
const { createSmartAlert } = require('../services/alertService');
const aiService = require('../services/aiService');

exports.getAll = async (req, res, next) => {
  try {
    const { status, severity, department, type } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (severity) filter.severity = severity;
    if (department) filter.department = department;
    if (type) filter.type = type;
    const issues = await Issue.find(filter)
      .populate('reporter', 'name email')
      .populate('asset', 'name type')
      .sort('-createdAt');
    res.json({ count: issues.length, issues });
  } catch (err) { next(err); }
};

exports.getOne = async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id)
      .populate('reporter', 'name email')
      .populate('asset');
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    res.json({ issue });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { type, description, lat, lng, address, severity, department, assetId } = req.body;
    const issueData = {
      type, description, severity, department,
      reporter: req.user._id,
      location: { type: 'Point', coordinates: [parseFloat(lng)||0, parseFloat(lat)||0], address },
    };
    if (assetId) issueData.asset = assetId;
    if (req.file) {
      issueData.images = [req.file.filename];
      try {
        const aiResult = await aiService.analyzeImage(req.file.path);
        issueData.aiAnalysis = aiResult;
      } catch (aiErr) { console.warn('AI analysis failed:', aiErr.message); }
    }
    const issue = await Issue.create(issueData);
    if (assetId) {
      await Asset.findByIdAndUpdate(assetId, { $push: { issueHistory: issue._id } });
    }
    await createSmartAlert(issue);
    res.status(201).json({ issue });
  } catch (err) { next(err); }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const update = { status };
    if (status === 'Resolved') update.resolvedAt = new Date();
    const issue = await Issue.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    res.json({ issue });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await Issue.findByIdAndDelete(req.params.id);
    res.json({ message: 'Issue deleted' });
  } catch (err) { next(err); }
};

exports.getStats = async (req, res, next) => {
  try {
    const bySeverity = await Issue.aggregate([{ $group: { _id: '$severity', count: { $sum: 1 } } }]);
    const byStatus = await Issue.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
    const byType = await Issue.aggregate([{ $group: { _id: '$type', count: { $sum: 1 } } }]);
    res.json({ bySeverity, byStatus, byType });
  } catch (err) { next(err); }
};
