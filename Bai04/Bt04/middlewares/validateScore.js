/**
 * Middleware kiểm tra tính hợp lệ của dữ liệu nhập từ form
 */
const validateScore = (req, res, next) => {
  const { fullName, regularScore, midtermScore, finalScore } = req.body;
  const errors = [];

  // 1. Kiểm tra họ tên không được để trống
  if (!fullName || fullName.trim() === '') {
    errors.push('Họ và tên sinh viên không được để trống.');
  }

  // 2. Hàm dùng chung để kiểm tra từng cột điểm (phải nhập, là số, nằm trong khoảng 0 - 10)
  const checkScore = (rawValue, label) => {
    if (rawValue === undefined || String(rawValue).trim() === '') {
      errors.push(`${label} không được để trống.`);
      return;
    }

    const num = Number(rawValue);
    if (Number.isNaN(num) || !Number.isFinite(num)) {
      errors.push(`${label} phải là một giá trị số hợp lệ.`);
      return;
    }

    if (num < 0 || num > 10) {
      errors.push(`${label} phải nằm trong khoảng từ 0 đến 10.`);
    }
  };

  checkScore(regularScore, 'Điểm thường xuyên');
  checkScore(midtermScore, 'Điểm giữa kỳ');
  checkScore(finalScore, 'Điểm cuối kỳ');

  // 3. Nếu có lỗi, tạo đối tượng Error với status 400 và chuyển sang Error Middleware
  if (errors.length > 0) {
    const err = new Error(errors.join(' '));
    err.status = 400;
    return next(err);
  }

  // 4. Dữ liệu hợp lệ -> chuẩn hóa và cho phép đi tiếp vào Route xử lý
  req.validatedData = {
    fullName: fullName.trim(),
    regularScore: Number(regularScore),
    midtermScore: Number(midtermScore),
    finalScore: Number(finalScore),
  };

  next();
};

module.exports = validateScore;
