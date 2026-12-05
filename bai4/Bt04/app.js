const express = require('express');
const path = require('path');
const indexRoutes = require('./routes/index');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Pug template engine
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware đọc dữ liệu form POST và file tĩnh
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Định tuyến chính
app.use('/', indexRoutes);

// Middleware xử lý lỗi 404 và lỗi tập trung
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});