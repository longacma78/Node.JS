const express = require('express');
const path = require('path');
const scoreRoutes = require('./routes/scoreRoutes');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Template Engine là Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware đọc dữ liệu từ form (phương thức POST)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Cấu hình thư mục chứa file tĩnh (CSS, hình ảnh...)
app.use(express.static(path.join(__dirname, 'public')));

// Sử dụng Route chính
app.use('/', scoreRoutes);

// Middleware xử lý lỗi 404 (Không tìm thấy trang)
app.use(notFoundHandler);

// Middleware xử lý lỗi tập trung (400, 500...)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server đang chạy tại: http://localhost:${PORT}`);
});
