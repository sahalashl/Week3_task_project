const router = require('express').Router();
const appCtrl = require('../controllers/applicationController');
const auth = require('../middleware/authMiddleware');
router.post('/apply', auth, appCtrl.apply);
router.get('/job/:jobId', auth, appCtrl.getApplicationsForJob);
module.exports = router;
