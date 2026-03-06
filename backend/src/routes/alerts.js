const router = require('express').Router();
const { protect } = require('../middleware/auth');
const Alert = require('../models/Alert');

router.get('/', protect, async (req, res, next) => {
  try {
    const alerts = await Alert.find({ targetRole: { $in: [req.user.role, 'All'] } })
      .sort('-createdAt').limit(50);
    res.json({ alerts });
  } catch (err) { next(err); }
});

router.patch('/:id/read', protect, async (req, res, next) => {
  try {
    const alert = await Alert.findByIdAndUpdate(req.params.id,
      { $addToSet: { readBy: req.user._id } }, { new: true });
    res.json({ alert });
  } catch (err) { next(err); }
});

router.patch('/read-all', protect, async (req, res, next) => {
  try {
    await Alert.updateMany({}, { $addToSet: { readBy: req.user._id } });
    res.json({ message: 'All marked as read' });
  } catch (err) { next(err); }
});

module.exports = router;
