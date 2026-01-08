const express = require('express');
const router = express.Router();
const classificationController = require('../controllers/classification.controller');

router.post('/classify', classificationController.classify);

module.exports = router;
