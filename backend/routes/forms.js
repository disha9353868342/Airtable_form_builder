const express = require('express');
const router = express.Router();
const { createForm, getForm } = require('../controllers/formController');

router.post('/', createForm);
router.get('/:formId', getForm);

module.exports = router;
