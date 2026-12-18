const bookModel = require('../models/bookModel');

// 1. Xem danh sách & tìm kiếm sách
const listBooks = (req, res, next) => {
  try {
    const keyword = req.query.keyword || '';
    const category = req.query.category || '';

    const books = keyword || category
      ? bookModel.searchBooks(keyword, category)
      : bookModel.getAllBooks();

    const categories = bookModel.getCategories();
    const totalQuantity = books.reduce((sum, item) => sum + item.quantity, 0);

    res.render('index', {
      title: 'Quản lý thư viện - Danh sách sách',
      books,
      categories,
      keyword,
      selectedCategory: category,
      totalQuantity,
    });
  } catch (error) {
    next(error);
  }
};

// 2. Xem chi tiết một quyển sách
const showDetail = (req, res, next) => {
  try {
    const book = bookModel.getBookById(req.params.id);
    if (!book) {
      const err = new Error(`Không tìm thấy quyển sách có mã "${req.params.id}".`);
      err.status = 404;
      return next(err);
    }

    res.render('detail', {
      title: `Chi tiết sách: ${book.title}`,
      book,
    });
  } catch (error) {
    next(error);
  }
};

// 3. Hiển thị form thêm sách mới
const showAddForm = (req, res) => {
  res.render('form', {
    title: 'Thêm sách mới',
    isEdit: false,
    book: {},
    errorMessage: null,
  });
};

// 4. Xử lý thêm sách mới
const createBook = (req, res, next) => {
  try {
    bookModel.createBook(req.validatedBook);
    res.redirect('/books');
  } catch (error) {
    next(error);
  }
};

// 5. Hiển thị form sửa sách
const showEditForm = (req, res, next) => {
  try {
    const book = bookModel.getBookById(req.params.id);
    if (!book) {
      const err = new Error(`Không tìm thấy quyển sách có mã "${req.params.id}" để sửa.`);
      err.status = 404;
      return next(err);
    }

    res.render('form', {
      title: `Chỉnh sửa sách: ${book.title}`,
      isEdit: true,
      book,
      errorMessage: null,
    });
  } catch (error) {
    next(error);
  }
};

// 6. Xử lý cập nhật sách
const updateBook = (req, res, next) => {
  try {
    const updated = bookModel.updateBook(req.params.id, req.validatedBook);
    if (!updated) {
      const err = new Error(`Không tìm thấy quyển sách có mã "${req.params.id}" để cập nhật.`);
      err.status = 404;
      return next(err);
    }

    res.redirect(`/books/${updated.id}`);
  } catch (error) {
    next(error);
  }
};

// 7. Xử lý xóa sách
const deleteBook = (req, res, next) => {
  try {
    const isDeleted = bookModel.deleteBook(req.params.id);
    if (!isDeleted) {
      const err = new Error(`Không tìm thấy quyển sách có mã "${req.params.id}" để xóa.`);
      err.status = 404;
      return next(err);
    }

    res.redirect('/books');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listBooks,
  showDetail,
  showAddForm,
  createBook,
  showEditForm,
  updateBook,
  deleteBook,
};
