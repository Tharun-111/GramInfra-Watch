const Asset = require('../models/Asset');

exports.getAll = async (req, res, next) => {
  try {
    const { type, condition, zone, department } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (condition) filter.condition = condition;
    if (zone) filter.zone = zone;
    if (department) filter.department = department;
    const assets = await Asset.find(filter).populate('createdBy', 'name');
    res.json({ count: assets.length, assets });
  } catch (err) { next(err); }
};

exports.getOne = async (req, res, next) => {
  try {
    const asset = await Asset.findById(req.params.id).populate('issueHistory');
    if (!asset) return res.status(404).json({ message: 'Asset not found' });
    res.json({ asset });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { name, type, lat, lng, zone, condition, lastMaintenance, department, age } = req.body;
    const asset = await Asset.create({
      name, type, zone, condition, lastMaintenance, department, age,
      location: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
      createdBy: req.user._id,
    });
    res.status(201).json({ asset });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const { lat, lng, ...rest } = req.body;
    const update = { ...rest };
    if (lat && lng) update.location = { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] };
    const asset = await Asset.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!asset) return res.status(404).json({ message: 'Asset not found' });
    res.json({ asset });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await Asset.findByIdAndDelete(req.params.id);
    res.json({ message: 'Asset deleted' });
  } catch (err) { next(err); }
};

exports.getStats = async (req, res, next) => {
  try {
    const stats = await Asset.aggregate([
      { $group: { _id: '$condition', count: { $sum: 1 } } }
    ]);
    const byType = await Asset.aggregate([
      { $group: { _id: '$type', count: { $sum: 1 } } }
    ]);
    res.json({ byCondition: stats, byType });
  } catch (err) { next(err); }
};
