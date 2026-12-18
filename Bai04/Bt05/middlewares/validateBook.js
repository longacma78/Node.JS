const bookModel = require('../models/bookModel');

const validateBook = (req, res, next) => {
  const isEdit = Boolean(req.params.id);
  const id = isEdit ? req.params.id : req.body.id;
  const { title, author, category, year, quantity } = req.body;
  const errors = [];

  // 1. Kiểm tra mã sách (khi thêm mới)
  if (!isEdit) {
    if (!id || id.trim() === '') {
      errors.push('Mã sách không được để trống.');
    } else if (bookModel.getBookById(id.trim())) {
      errors.push(`Mã sách "${id.trim()}" đã tồn tại trong hệ thống.`);
    }
  }

  // 2. Kiểm tra tên sách, tác giả, thể loại
  if (!title || title.trim() === '') {
    errors.push('Tên sách không được để trống.');
  }
  if (!author || author.trim() === '') {
    errors.push('Tên tác giả không được để trống.');
  }
  if (!category || category.trim() === '') {
    errors.push('Thể loại không được để trống.');
  }

  // 3. Kiểm tra năm xuất bản
  const currentYear = new Date().getFullYear();
  if (year === undefined || String(year).trim() === '') {
    errors.push('Năm xuất bản không được để trống.');
  } else {
    const parsedYear = Number(year);
    if (!Number.isInteger(parsedYear) || parsedYear < 1000 || parsedYear > currentYear) {
      errors.push(`Năm xuất bản phải là số nguyên từ 1000 đến ${currentYear}.`);
    }
  }

  // 4. Kiểm tra số lượng
  if (quantity === undefined || String(quantity).trim() === '') {
    errors.push('Số lượng không được để trống.');
  } else {
    const parsedQty = Number(quantity);
    if (!Number.isInteger(parsedQty) || parsedQty < 0) {
      errors.push('Số lượng phải là số nguyên lớn hơn hoặc bằng 0.');
    }
  }

  // Nếu có lỗi -> tạo Error 400 kèm dữ liệu form để Error Middleware hiển thị lại
  if (errors.length > 0) {
    const err = new Error(errors.join(' '));
    err.status = 400;
    err.viewData = {
      isEdit,
      book: {
        id: id ? id.trim() : '',
        title: title || '',
        author: author || '',
        category: category || '',
        year: year || '',
        quantity: quantity || '',
      },
    };
    return next(err);
  }

  // Dữ liệu hợp lệ -> chuẩn hóa trước khi đưa vào Controller
  req.validatedBook = {
    id: id.trim().toUpperCase(),
    title: title.trim(),
    author: author.trim(),
    category: category.trim(),
    year: Number(year),
    quantity: Number(quantity),
  };

  next();
};

module.exports = validateBook;
