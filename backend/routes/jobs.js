const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { createJob, listJobs, getJob } = require('../controllers/jobController');
router.get('/', listJobs);
router.get('/:id', getJob);
router.post('/', auth, createJob);
module.exports = router;
