// Middleware bắt lỗi 404 khi không tìm thấy route
const notFoundHandler = (req, res, next) => {
  const err = new Error(`Không tìm thấy đường dẫn: ${req.originalUrl}`);
  err.status = 404;
  next(err);
};

// Middleware xử lý lỗi tập trung (4 tham số)
const errorHandler = (err, req, res, next) => {
  const statusCode = err.status || 500;

  // Nếu là lỗi kiểm tra dữ liệu đầu vào (400), hiển thị lại form kèm thông báo lỗi
  if (statusCode === 400) {
    return res.status(400).render('index', {
      title: 'Tính điểm trung bình học tập',
      errors: err.errors || [err.message],
      oldInput: err.oldInput || {},
      result: null,
    });
  }

  // Các lỗi khác (404, 500...) hiển thị trang lỗi riêng
  res.status(statusCode).render('error', {
    title: `Lỗi ${statusCode}`,
    statusCode,
    message: err.message || 'Đã xảy ra lỗi hệ thống.',
  });
};

module.exports = {
  notFoundHandler,
  errorHandler,
};