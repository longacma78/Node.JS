const express = require('express');
const path = require('path');
const indexRouter = require('./routes/index');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use('/', indexRouter);

app.use((req, res) => {
  res.status(404).send(`
    <!DOCTYPE html>
    <html lang="vi">
    <head>
      <meta charset="UTF-8" />
      <title>404 - Không tìm thấy trang</title>
      <link rel="stylesheet" href="/css/style.css" />
    </head>
    <body>
      <div class="container">
        <div class="alert-error">
          <strong>404:</strong> Đường dẫn không tồn tại.
        </div>
        <a href="/products" class="btn">Về trang sản phẩm</a>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại: http://localhost:${PORT}/products`);
});
