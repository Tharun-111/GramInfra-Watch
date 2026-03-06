const router = require('express').Router();
const ctrl = require('../controllers/assetController');
const { protect, authorize } = require('../middleware/auth');

router.get('/stats',   protect, ctrl.getStats);
router.get('/',        protect, ctrl.getAll);
router.get('/:id',     protect, ctrl.getOne);
router.post('/',       protect, authorize('Admin'), ctrl.create);
router.patch('/:id',   protect, authorize('Admin','Department Officer'), ctrl.update);
router.delete('/:id',  protect, authorize('Admin'), ctrl.remove);

module.exports = router;
