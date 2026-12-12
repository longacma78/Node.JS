const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Tiêu đề công việc là bắt buộc'],
      trim: true,
      minlength: [2, 'Tiêu đề phải có ít nhất 2 ký tự'],
      maxlength: [200, 'Tiêu đề không được vượt quá 200 ký tự'],
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [1000, 'Mô tả không được vượt quá 1000 ký tự'],
    },
    dueDate: {
      type: Date,
      required: [true, 'Thời hạn hoàn thành là bắt buộc'],
    },
    priority: {
      type: String,
      enum: {
        values: ['low', 'medium', 'high'],
        message: 'Mức độ ưu tiên chỉ chấp nhận: low, medium, high',
      },
      default: 'medium',
    },
    status: {
      type: String,
      enum: {
        values: ['pending', 'in-progress', 'completed'],
        message: 'Trạng thái chỉ chấp nhận: pending, in-progress, completed',
      },
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Task', taskSchema);