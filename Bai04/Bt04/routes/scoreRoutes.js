const express = require('express');
const router = express.Router();
const validateScore = require('../middlewares/validateScore');

// Hàm xếp loại học tập dựa trên điểm trung bình
const classifyScore = (average) => {
  if (average >= 9.0) return { label: 'Xuất sắc', rankClass: 'rank-excellent' };
  if (average >= 8.0) return { label: 'Giỏi', rankClass: 'rank-good' };
  if (average >= 6.5) return { label: 'Khá', rankClass: 'rank-fair' };
  if (average >= 5.0) return { label: 'Trung bình', rankClass: 'rank-average' };
  return { label: 'Yếu', rankClass: 'rank-weak' };
};

// [GET] / -> Hiển thị giao diện biểu mẫu nhập điểm
router.get('/', (req, res) => {
  res.render('index', {
    title: 'Tính điểm học tập',
    formData: {},
    result: null,
    errorMessage: null,
  });
});

// [POST] /tinh-diem -> Tiếp nhận dữ liệu, chạy qua validateScore trước khi tính toán
router.post('/tinh-diem', validateScore, (req, res, next) => {
  try {
    const { fullName, regularScore, midtermScore, finalScore } = req.validatedData;

    // Tính điểm trung bình theo trọng số: 20% TX + 30% GK + 50% CK
    const rawAverage = regularScore * 0.2 + midtermScore * 0.3 + finalScore * 0.5;
    const average = Number(rawAverage.toFixed(2));

    // Xếp loại học tập
    const classification = classifyScore(average);

    res.render('index', {
      title: 'Kết quả tính điểm học tập',
      formData: req.body,
      errorMessage: null,
      result: {
        fullName,
        regularScore,
        midtermScore,
        finalScore,
        average,
        classification: classification.label,
        rankClass: classification.rankClass,
      },
    });
  } catch (error) {
    next(error); // Đẩy lỗi phát sinh (nếu có) sang errorHandler
  }
});

module.exports = router;
