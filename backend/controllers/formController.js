const Form = require('../models/Form');

exports.createForm = async (req, res) => {
  try {
    const form = new Form(req.body);
    await form.save();
    res.status(201).json(form);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getForm = async (req, res) => {
  try {
    const form = await Form.findById(req.params.formId);
    res.json(form);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
