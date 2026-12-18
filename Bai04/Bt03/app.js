const express = require('express');
const path = require('path');
const { accessLogger, requestCounter } = require('./middleware/monitor');
const mainRoutes = require('./routes/index');

const app = express();
const PORT = process.env.PORT || 3000;

// Phục vụ file tĩnh (CSS) trước middleware để tránh đếm trùng lượt tải file CSS
app.use(express.static(path.join(__dirname, 'public')));

// Gắn Middleware ghi nhật ký và đếm số lượng yêu cầu
app.use(accessLogger);
app.use(requestCounter);

// Gắn các tuyến đường chính: /, /news, /stats, /admin
app.use('/', mainRoutes);

// Xử lý lỗi 404 cho các đường dẫn không tồn tại
app.use((req, res) => {
  res.status(404).send(`
    <!DOCTYPE html>
    <html lang="vi">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>404 - Không tìm thấy trang</title>
      <link rel="stylesheet" href="/css/style.css">
    </head>
    <body>
      <header class="navbar">
        <div class="container nav-inner">
          <a href="/" class="brand">AccessMonitor</a>
          <nav class="nav-links">
            <a href="/">Trang chủ</a>
            <a href="/news">Tin tức</a>
            <a href="/stats">Thống kê</a>
            <a href="/admin">Quản trị</a>
          </nav>
        </div>
      </header>

      <main class="container">
        <section class="card error-box border-404">
          <span class="badge badge-404">HTTP 404 Not Found</span>
          <h1>Không tìm thấy trang</h1>
          <p>Đường dẫn <code>${req.originalUrl}</code> không tồn tại trên hệ thống.</p>
          <a href="/" class="btn">Về Trang chủ</a>
        </section>
      </main>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
