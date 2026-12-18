require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Kết nối MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Phục vụ giao diện web tĩnh
app.use(express.static(path.join(__dirname, 'public')));

// Routes API
app.use('/api/tasks', taskRoutes);

// Bắt các route API không tồn tại -> 404
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint API không tồn tại',
  });
});

// Xử lý lỗi JSON đầu vào không hợp lệ
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Định dạng JSON gửi lên không hợp lệ',
    });
  }
  return res.status(500).json({
    success: false,
    message: 'Lỗi hệ thống không xác định',
  });
});

// Khởi chạy server
app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại: http://localhost:${PORT}`);
});