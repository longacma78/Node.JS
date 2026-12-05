const express = require('express');
const router = express.Router();
const validateScoreInput = require('../middleware/validateInput');

const xepLoaiHocTap = (diemTB) => {
  if (diemTB >= 9.0) return { label: 'Xuất sắc', badge: 'excellent' };
  if (diemTB >= 8.0) return { label: 'Giỏi', badge: 'good' };
  if (diemTB >= 6.5) return { label: 'Khá', badge: 'fair' };
  if (diemTB >= 5.0) return { label: 'Trung bình', badge: 'average' };
  return { label: 'Yếu', badge: 'weak' };
};

// GET: Hiển thị biểu mẫu
router.get('/', (req, res) => {
  res.render('index', {
    title: 'Tính điểm trung bình học tập',
    errors: [],
    oldInput: {},
    result: null,
  });
});

// POST: Tiếp nhận dữ liệu, qua middleware kiểm tra đầu vào rồi tính toán
router.post('/tinh-diem', validateScoreInput, (req, res) => {
  const { hoTen, diemThuongXuyen, diemGiuaKy, diemCuoiKy } = req.validatedData;

  // Trọng số: 20% thường xuyên, 30% giữa kỳ, 50% cuối kỳ
  const diemTB = Number(
    (diemThuongXuyen * 0.2 + diemGiuaKy * 0.3 + diemCuoiKy * 0.5).toFixed(2)
  );
  const xepLoai = xepLoaiHocTap(diemTB);

  res.render('index', {
    title: 'Kết quả học tập',
    errors: [],
    oldInput: req.validatedData,
    result: {
      hoTen,
      diemThuongXuyen,
      diemGiuaKy,
      diemCuoiKy,
      diemTB,
      xepLoai,
    },
  });
});

module.exports = router;