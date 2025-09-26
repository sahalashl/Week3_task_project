const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const userCtrl = require('../controllers/userController');
router.get('/me', auth, userCtrl.getProfile);
router.put('/me', auth, userCtrl.updateProfile);
module.exports = router;
