const router = require('express').Router();
const { protect, authorize } = require('../middleware/auth');
const Asset = require('../models/Asset');
const Issue = require('../models/Issue');

router.get('/health', protect, async (req, res, next) => {
  try {
    const assets = await Asset.find();
    const scores = { Good: 100, Moderate: 60, Critical: 20 };
    const overall = Math.round(assets.reduce((s, a) => s + (scores[a.condition] || 0), 0) / (assets.length || 1));
    const byZone = {};
    assets.forEach(a => {
      if (!byZone[a.zone]) byZone[a.zone] = [];
      byZone[a.zone].push(scores[a.condition] || 0);
    });
    const zoneScores = Object.entries(byZone).map(([zone, vals]) => ({
      zone, score: Math.round(vals.reduce((s, v) => s + v, 0) / vals.length)
    }));
    res.json({ overall, zoneScores, assetCount: assets.length });
  } catch (err) { next(err); }
});

router.get('/issues', protect, async (req, res, next) => {
  try {
    const total = await Issue.countDocuments();
    const open = await Issue.countDocuments({ status: 'Open' });
    const resolved = await Issue.countDocuments({ status: 'Resolved' });
    const critical = await Issue.countDocuments({ severity: 'Critical' });
    res.json({ total, open, resolved, critical });
  } catch (err) { next(err); }
});

module.exports = router;
