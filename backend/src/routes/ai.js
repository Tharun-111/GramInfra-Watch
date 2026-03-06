const router = require('express').Router();
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');
const aiService = require('../services/aiService');

router.post('/analyze', protect, upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'Image required' });
    const result = await aiService.analyzeImage(req.file.path);
    res.json({ result });
  } catch (err) { next(err); }
});

router.post('/predict/:assetId', protect, async (req, res, next) => {
  try {
    const Asset = require('../models/Asset');
    const Issue = require('../models/Issue');
    const asset = await Asset.findById(req.params.assetId);
    if (!asset) return res.status(404).json({ message: 'Asset not found' });
    const issueCount = await Issue.countDocuments({ asset: asset._id });
    const daysSince = asset.lastMaintenance
      ? Math.floor((Date.now() - asset.lastMaintenance.getTime()) / 86400000) : 365;
    const result = await aiService.predictFailure({
      condition: asset.condition,
      type: asset.type,
      age: asset.age,
      lastMaintenance: asset.lastMaintenance?.toISOString().split('T')[0] || '2020-01-01',
      issueCount,
    });
    await Asset.findByIdAndUpdate(req.params.assetId, { failureRisk: Math.round(result.failure_probability * 100) });
    res.json({ result });
  } catch (err) { next(err); }
});

module.exports = router;
