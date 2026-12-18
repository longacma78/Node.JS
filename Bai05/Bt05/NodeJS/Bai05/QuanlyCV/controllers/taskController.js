const mongoose = require('mongoose');
const Task = require('../models/Task');

// [GET] /api/tasks (Hỗ trợ lọc: ?status=completed, ?priority=high)
exports.getAllTasks = async (req, res) => {
  try {
    const filter = {};
    const { status, priority } = req.query;

    if (status) {
      const validStatuses = ['pending', 'in-progress', 'completed'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Tham số status không hợp lệ (chấp nhận: pending, in-progress, completed)',
        });
      }
      filter.status = status;
    }

    if (priority) {
      const validPriorities = ['low', 'medium', 'high'];
      if (!validPriorities.includes(priority)) {
        return res.status(400).json({
          success: false,
          message: 'Tham số priority không hợp lệ (chấp nhận: low, medium, high)',
        });
      }
      filter.priority = priority;
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi lấy danh sách công việc',
      error: error.message,
    });
  }
};

// [GET] /api/tasks/:id - Xem chi tiết công việc
exports.getTaskById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không đúng định dạng MongoDB ObjectId',
      });
    }

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc với ID này',
      });
    }

    return res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi xem chi tiết công việc',
      error: error.message,
    });
  }
};

// [POST] /api/tasks - Thêm công việc mới
exports.createTask = async (req, res) => {
  try {
    const { title, description, dueDate, priority, status } = req.body;

    const newTask = await Task.create({
      title,
      description,
      dueDate,
      priority,
      status,
    });

    return res.status(201).json({
      success: true,
      message: 'Tạo công việc thành công',
      data: newTask,
    });
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      const messages = error.errors
        ? Object.values(error.errors).map((err) => err.message)
        : ['Dữ liệu đầu vào không hợp lệ'];

      return res.status(400).json({
        success: false,
        message: 'Dữ liệu không hợp lệ',
        errors: messages,
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi thêm công việc',
      error: error.message,
    });
  }
};

// [PUT] /api/tasks/:id - Cập nhật công việc
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không đúng định dạng',
      });
    }

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng cung cấp dữ liệu cần cập nhật',
      });
    }

    const updatedTask = await Task.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc để cập nhật',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Cập nhật công việc thành công',
      data: updatedTask,
    });
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      const messages = error.errors
        ? Object.values(error.errors).map((err) => err.message)
        : ['Dữ liệu cập nhật không hợp lệ'];

      return res.status(400).json({
        success: false,
        message: 'Dữ liệu không hợp lệ',
        errors: messages,
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi cập nhật công việc',
      error: error.message,
    });
  }
};

// [DELETE] /api/tasks/:id - Xóa công việc
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không đúng định dạng',
      });
    }

    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc để xóa',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Xóa công việc thành công',
      data: deletedTask,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi xóa công việc',
      error: error.message,
    });
  }
};