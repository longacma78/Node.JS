const parseScore = (value, fieldName) => {
  if (value === undefined || value === null || String(value).trim() === '') {
    return { error: `${fieldName} không được để trống.` };
  }
  const num = Number(value);
  if (Number.isNaN(num) || num < 0 || num > 10) {
    return { error: `${fieldName} phải là số hợp lệ từ 0 đến 10.` };
  }
  return { value: num };
};

const validateScoreInput = (req, res, next) => {
  const { hoTen, diemThuongXuyen, diemGiuaKy, diemCuoiKy } = req.body;
  const errors = [];

  if (!hoTen || String(hoTen).trim() === '') {
    errors.push('Họ tên sinh viên không được để trống.');
  } else if (String(hoTen).trim().length < 2) {
    errors.push('Họ tên sinh viên phải có ít nhất 2 ký tự.');
  }

  const tx = parseScore(diemThuongXuyen, 'Điểm thường xuyên');
  const gk = parseScore(diemGiuaKy, 'Điểm giữa kỳ');
  const ck = parseScore(diemCuoiKy, 'Điểm cuối kỳ');

  if (tx.error) errors.push(tx.error);
  if (gk.error) errors.push(gk.error);
  if (ck.error) errors.push(ck.error);

  if (errors.length > 0) {
    const err = new Error('Dữ liệu đầu vào không hợp lệ.');
    err.status = 400;
    err.errors = errors;
    err.oldInput = req.body;
    return next(err); // Đẩy sang Middleware xử lý lỗi
  }

  req.validatedData = {
    hoTen: String(hoTen).trim(),
    diemThuongXuyen: tx.value,
    diemGiuaKy: gk.value,
    diemCuoiKy: ck.value,
  };

  next();
};

module.exports = validateScoreInput;