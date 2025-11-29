const express = require('express');
const router = express.Router();
const { airtableWebhook } = require('../controllers/webhookController');

router.post('/airtable', airtableWebhook);

module.exports = router;
