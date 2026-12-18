/**
 * Middleware bắt lỗi 404 khi người dùng truy cập đường dẫn không tồn tại
 */
const notFoundHandler = (req, res, next) => {
  const err = new Error(`Không tìm thấy đường dẫn: ${req.originalUrl}`);
  err.status = 404;
  next(err);
};

/**
 * Middleware xử lý lỗi tập trung (Error-Handling Middleware chuẩn 4 tham số của Express)
 */
const errorHandler = (err, req, res, next) => {
  const statusCode = err.status || 500;
  const message = err.message || 'Đã xảy ra lỗi không xác định trên máy chủ.';

  // Ghi log lỗi ra terminal để lập trình viên theo dõi
  console.error(`[ERROR ${statusCode}] ${message}`);

  // Nếu là lỗi nhập liệu (400) từ form tính điểm -> hiển thị lại ngay trên trang chủ kèm dữ liệu đã nhập
  if (statusCode === 400) {
    return res.status(400).render('index', {
      title: 'Tính điểm học tập - Lỗi nhập liệu',
      errorMessage: message,
      formData: req.body || {},
      result: null,
    });
  }

  // Các lỗi khác (404, 500...) -> render trang thông báo lỗi riêng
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
