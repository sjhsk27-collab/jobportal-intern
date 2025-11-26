const express = require('express');
const multer = require('multer');
const upload = multer({ dest: process.env.UPLOAD_DIR || 'uploads/' });
const router = express.Router();
const auth = require('../middlewares/auth');
const { apply, listApplicationsForJob } = require('../controllers/applicationController');
router.post('/apply', auth, upload.single('resume'), apply);
router.get('/job/:jobId', auth, listApplicationsForJob);
module.exports = router;
