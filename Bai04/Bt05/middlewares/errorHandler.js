const notFoundHandler = (req, res, next) => {
  const err = new Error(`Không tìm thấy đường dẫn: ${req.originalUrl}`);
  err.status = 404;
  next(err);
};

const errorHandler = (err, req, res, next) => {
  const statusCode = err.status || 500;
  const message = err.message || 'Đã xảy ra lỗi không xác định trên máy chủ.';

  console.error(`[ERROR ${statusCode}] ${message}`);

  // Lỗi 400 từ form thêm/sửa sách -> render lại form kèm thông báo lỗi
  if (statusCode === 400 && err.viewData) {
    return res.status(400).render('form', {
      title: err.viewData.isEdit ? 'Chỉnh sửa sách' : 'Thêm sách mới',
      isEdit: err.viewData.isEdit,
      book: err.viewData.book,
      errorMessage: message,
    });
  }

  // Các lỗi 404 hoặc 500 -> render trang error.pug
  return res.status(statusCode).render('error', {
    title: `Lỗi ${statusCode}`,
    statusCode,
    message,
  });
};

module.exports = {
  notFoundHandler,
  errorHandler,
};
