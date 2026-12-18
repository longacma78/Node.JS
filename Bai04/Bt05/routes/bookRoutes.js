const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const validateBook = require('../middlewares/validateBook');

// Danh sách & Tìm kiếm sách
router.get('/', bookController.listBooks);

// Thêm sách mới (đặt trước route /:id để không bị nhầm 'add' là :id)
router.get('/add', bookController.showAddForm);
router.post('/add', validateBook, bookController.createBook);

// Sửa thông tin sách
router.get('/:id/edit', bookController.showEditForm);
router.post('/:id/edit', validateBook, bookController.updateBook);

// Xóa sách
router.post('/:id/delete', bookController.deleteBook);

// Xem chi tiết sách
router.get('/:id', bookController.showDetail);

module.exports = router;
