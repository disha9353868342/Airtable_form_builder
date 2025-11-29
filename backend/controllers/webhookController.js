const Response = require('../models/Response');

exports.airtableWebhook = async (req, res) => {
  const { eventType, recordId, fields } = req.body;

  try {
    if (eventType === 'update') {
      await Response.findOneAndUpdate(
        { airtableRecordId: recordId },
        { answers: fields, updatedAt: Date.now() }
      );
    } else if (eventType === 'delete') {
      await Response.findOneAndUpdate(
        { airtableRecordId: recordId },
        { deletedInAirtable: true }
      );
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
