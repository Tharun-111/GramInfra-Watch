const router = require('express').Router();
const ctrl = require('../controllers/issueController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/stats',          protect, ctrl.getStats);
router.get('/',               protect, ctrl.getAll);
router.get('/:id',            protect, ctrl.getOne);
router.post('/',              protect, upload.single('image'), ctrl.create);
router.patch('/:id/status',   protect, authorize('Admin','Department Officer'), ctrl.updateStatus);
router.delete('/:id',         protect, authorize('Admin'), ctrl.remove);

module.exports = router;
