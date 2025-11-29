const mongoose = require('mongoose');

const formSchema = new mongoose.Schema({
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  airtableBaseId: String,
  airtableTableId: String,
  questions: [
    {
      questionKey: String,
      airtableFieldId: String,
      label: String,
      type: String,
      required: Boolean,
      conditionalRules: {
        logic: { type: String, enum: ['AND', 'OR'] },
        conditions: [
          {
            questionKey: String,
            operator: { type: String, enum: ['equals','notEquals','contains'] },
            value: mongoose.Schema.Types.Mixed
          }
        ]
      }
    }
  ]
});

module.exports = mongoose.model('Form', formSchema);
