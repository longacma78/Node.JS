require('dotenv').config();
const mongoose = require('mongoose');
const Task = require('./models/Task');

const sampleTasks = [
  {
    title: 'Hoàn thành API Quản lý công việc',
    description: 'Xây dựng đầy đủ CRUD và filter theo status, priority bằng Express & MongoDB',
    dueDate: new Date('2026-12-18'),
    priority: 'high',
    status: 'completed',
  },
  {
    title: 'Kiểm thử tất cả API bằng Postman',
    description: 'Test các trường hợp hợp lệ và dữ liệu lỗi (400, 404)',
    dueDate: new Date('2026-12-20'),
    priority: 'high',
    status: 'in-progress',
  },
  {
    title: 'Thiết kế giao diện trang chủ',
    description: 'Làm giao diện web mượt, có lọc công việc và thống kê',
    dueDate: new Date('2026-12-22'),
    priority: 'medium',
    status: 'pending',
  },
  {
    title: 'Triển khai lên Render / Railway & cập nhật README.md',
    description: 'Chụp ảnh minh chứng localhost và gắn link chạy thực tế',
    dueDate: new Date('2026-12-25'),
    priority: 'low',
    status: 'pending',
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('🔗 Đã kết nối MongoDB...');

    await Task.deleteMany({});
    await Task.insertMany(sampleTasks);

    console.log('✅ Đã tạo database "quanly_cv" và thêm 4 công việc mẫu thành công!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Lỗi khi seed dữ liệu:', error.message);
    process.exit(1);
  }
};

seedDatabase();