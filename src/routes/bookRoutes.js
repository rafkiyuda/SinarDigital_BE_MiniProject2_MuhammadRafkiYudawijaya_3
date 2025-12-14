const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const validate = require('../middlewares/validator');
const uploadMiddleware = require('../middlewares/upload');

router.get('/', bookController.getAllBooks);
router.get('/:id', bookController.getBookById);
router.post('/', uploadMiddleware, validate('book'), bookController.createBook);
router.put('/:id', uploadMiddleware, validate('book'), bookController.updateBook);
router.delete('/:id', bookController.deleteBook);

module.exports = router;
