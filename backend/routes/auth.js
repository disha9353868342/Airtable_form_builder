const express = require('express');
const router = express.Router();
const { airtableLogin, airtableCallback } = require('../controllers/authController');

router.get('/airtable', airtableLogin);
router.get('/airtable/callback', airtableCallback);

module.exports = router;
