const express = require('express');
const router = express.Router();
const authorController = require('../controllers/authorController');
const validate = require('../middlewares/validator');

router.get('/', authorController.getAllAuthors);
router.get('/:id', authorController.getAuthorById);
router.post('/', validate('author'), authorController.createAuthor);
router.put('/:id', validate('author'), authorController.updateAuthor);
router.delete('/:id', authorController.deleteAuthor);

module.exports = router;
