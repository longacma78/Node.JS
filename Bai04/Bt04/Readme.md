# Bài 04: Xây dựng ứng dụng tính điểm học tập (ExpressJS + Pug)

- **Sinh viên thực hiện:** Nguyễn Thành Long
- **Công nghệ sử dụng:** Node.js, Express Framework, Pug Template Engine

---

## Phần 1: Các lệnh thực hiện, Phân tích chi tiết code & Kết quả trên Localhost

### 1.1. Các lệnh khởi tạo và chạy trên máy cá nhân (Localhost)

```powershell
# 1. Tạo cấu trúc thư mục dự án Bt04
New-Item -ItemType Directory -Force -Path "Bt04\middlewares", "Bt04\routes", "Bt04\views", "Bt04\public\css"
cd "Bt04"

# 2. Tạo các tập tin mã nguồn
New-Item -ItemType File -Force -Path "app.js", ".gitignore", "Readme.md", "middlewares\validateScore.js", "middlewares\errorHandler.js", "routes\scoreRoutes.js", "views\layout.pug", "views\index.pug", "views\error.pug", "public\css\style.css"

# 3. Khởi tạo package.json và cài đặt thư viện
npm init -y
npm install express pug
npm install --save-dev nodemon

# 4. Chạy ứng dụng trên localhost
npm run dev
```

Truy cập ứng dụng tại trình duyệt: `http://localhost:3000`

---

### 1.2. Phân tích code: Đoạn code nào xử lý chức năng nào?

#### 1. Khởi tạo Server, cấu hình Pug và luồng Middleware (`app.js`)

**Đoạn code 1 — Cấu hình giao diện Pug và port chạy server:**
```javascript
const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
```
- **Chức năng xử lý:**
  - `process.env.PORT || 3000`: Lấy cổng tự động từ hệ thống hosting khi deploy (như Render), nếu chạy trên máy cá nhân (localhost) sẽ dùng cổng mặc định `3000`.
  - `app.set('view engine', 'pug')`: Thiết lập template engine mặc định là **Pug** để render giao diện HTML.
  - `app.set('views', path.join(__dirname, 'views'))`: Chỉ định thư mục chứa toàn bộ các file `.pug` là thư mục `views`.

**Đoạn code 2 — Tiếp nhận dữ liệu POST và tài nguyên tĩnh:**
```javascript
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
```
- **Chức năng xử lý:**
  - `express.urlencoded({ extended: true })`: Đọc và giải mã dữ liệu người dùng nhập từ `<form method="POST">` rồi gán vào `req.body` (nếu thiếu dòng này, `req.body` sẽ bị `undefined`).
  - `express.static(...)`: Mở quyền truy cập thư mục `public` để trình duyệt tải được file CSS (`/css/style.css`).

**Đoạn code 3 — Đăng ký Route và thứ tự Middleware xử lý lỗi:**
```javascript
app.use('/', scoreRoutes);
app.use(notFoundHandler);
app.use(errorHandler);
```
- **Chức năng xử lý:**
  - Mọi request hợp lệ đi vào `scoreRoutes` trước.
  - Nếu người dùng gõ sai URL không khớp route nào -> rơi xuống `notFoundHandler` (báo lỗi 404).
  - Mọi lỗi phát sinh trong quá trình kiểm tra dữ liệu hoặc chạy server đều được đẩy về `errorHandler` ở cuối cùng để xử lý tập trung.

---

#### 2. Xây dựng giao diện biểu mẫu và hiển thị kết quả bằng Pug (`views/`)

**Đoạn code 4 — Khung giao diện dùng chung (`views/layout.pug`):**
```pug
doctype html
html(lang="vi")
  head
    meta(charset="UTF-8")
    title= title || 'Ứng dụng tính điểm học tập'
    link(rel="stylesheet", href="/css/style.css")
  body
    .container
      header.header
        h1 Ứng dụng Tính Điểm Học Tập
      main
        block content
```
- **Chức năng xử lý:** Tạo bố cục (layout) khung sườn gồm phần đầu trang, nhúng CSS và vị trí `block content` để các trang con (`index.pug`, `error.pug`) kế thừa lại mà không phải viết lặp code HTML.

**Đoạn code 5 — Biểu mẫu nhập họ tên, 3 cột điểm và gửi POST (`views/index.pug`):**
```pug
extends layout

block content
  if errorMessage
    .alert.alert-error
      strong Lỗi dữ liệu: 
      span= errorMessage

  form.score-form(action="/tinh-diem", method="POST", novalidate)
    input#fullName(type="text", name="fullName", value=(formData && formData.fullName ? formData.fullName : ''))
    input#regularScore(type="number", name="regularScore", value=(formData && formData.regularScore !== undefined ? formData.regularScore : ''))
    input#midtermScore(type="number", name="midtermScore", value=(formData && formData.midtermScore !== undefined ? formData.midtermScore : ''))
    input#finalScore(type="number", name="finalScore", value=(formData && formData.finalScore !== undefined ? formData.finalScore : ''))
    button.btn-submit(type="submit") Tính điểm
```
- **Chức năng xử lý:**
  - `if errorMessage`: Chỉ hiển thị khung thông báo lỗi màu đỏ khi Middleware báo lỗi dữ liệu đầu vào.
  - `action="/tinh-diem", method="POST"`: Gửi dữ liệu form bằng phương thức **POST** lên route `/tinh-diem`.
  - `novalidate`: Tắt kiểm tra mặc định của trình duyệt để dữ liệu luôn được gửi lên server, giúp kiểm thử trực tiếp Middleware kiểm tra lỗi ở backend.
  - `value=(formData && ...)`: Giữ lại thông tin người dùng vừa nhập trên các ô input sau khi bấm nút tính điểm hoặc khi gặp lỗi nhập liệu.

**Đoạn code 6 — Hiển thị kết quả điểm trung bình và xếp loại (`views/index.pug`):**
```pug
  if result
    .result-card
      h2 Kết quả học tập
      .result-item
        span.label Họ và tên:
        span.value= result.fullName
      .result-item
        span.label Điểm trung bình:
        span.value.highlight= result.average
      .result-item
        span.label Xếp loại:
        span(class=`badge ${result.rankClass}`)= result.classification
```
- **Chức năng xử lý:** Khi server tính toán xong và truyền biến `result` về, khối này mới xuất hiện để in họ tên, điểm chi tiết, điểm trung bình và gắn màu huy hiệu (`rankClass`) tương ứng với mức xếp loại.

**Đoạn code 7 — Trang thông báo lỗi hệ thống / 404 (`views/error.pug`):**
```pug
extends layout

block content
  .error-page
    h2.error-code Lỗi #{statusCode}
    p.error-message= message
    a.btn-submit(href="/") Quay lại trang chủ
```
- **Chức năng xử lý:** Hiển thị mã lỗi (`404`, `500`...) và nội dung lỗi thân thiện khi người dùng truy cập sai đường dẫn hoặc server gặp sự cố.

---

#### 3. Kiểm tra dữ liệu đầu vào (`middlewares/validateScore.js`)

**Đoạn code 8 — Kiểm tra họ tên không được rỗng:**
```javascript
if (!fullName || fullName.trim() === '') {
  errors.push('Họ và tên sinh viên không được để trống.');
}
```
- **Chức năng xử lý:** Chặn trường hợp người dùng bỏ trống ô họ tên hoặc chỉ nhập toàn dấu cách (`trim()`).

**Đoạn code 9 — Hàm kiểm tra hợp lệ cho từng cột điểm (0 đến 10):**
```javascript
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
```
- **Chức năng xử lý:**
  - Kiểm tra chuỗi rỗng trước khi ép kiểu `Number()` (tránh lỗi trong JavaScript tự biến chuỗi rỗng `""` thành số `0`).
  - Dùng `Number.isNaN(num)` để chặn dữ liệu không phải số.
  - Kiểm tra `num < 0 || num > 10` để đảm bảo cả 3 cột điểm thường xuyên, giữa kỳ, cuối kỳ đều hợp lệ trong thang điểm 10.

**Đoạn code 10 — Quyết định cho đi tiếp hay đẩy sang Middleware lỗi:**
```javascript
if (errors.length > 0) {
  const err = new Error(errors.join(' '));
  err.status = 400;
  return next(err);
}

req.validatedData = {
  fullName: fullName.trim(),
  regularScore: Number(regularScore),
  midtermScore: Number(midtermScore),
  finalScore: Number(finalScore),
};

next();
```
- **Chức năng xử lý:**
  - Nếu có bất kỳ lỗi nào (`errors.length > 0`): tạo đối tượng `Error` với mã trạng thái `400` (Bad Request) và gọi `next(err)` để nhảy thẳng xuống `errorHandler`.
  - Nếu dữ liệu sạch: lưu dữ liệu đã chuẩn hóa kiểu số vào `req.validatedData` và gọi `next()` để chuyển sang bước tính điểm.

---

#### 4. Middleware xử lý lỗi tập trung (`middlewares/errorHandler.js`)

**Đoạn code 11 — Bắt lỗi sai đường dẫn (404):**
```javascript
const notFoundHandler = (req, res, next) => {
  const err = new Error(`Không tìm thấy đường dẫn: ${req.originalUrl}`);
  err.status = 404;
  next(err);
};
```
- **Chức năng xử lý:** Khi không có route nào khớp với URL người dùng yêu cầu, middleware này tự tạo lỗi `404` và chuyển tiếp đến `errorHandler`.

**Đoạn code 12 — Xử lý và phân loại lỗi để phản hồi giao diện (`errorHandler`):**
```javascript
const errorHandler = (err, req, res, next) => {
  const statusCode = err.status || 500;
  const message = err.message || 'Đã xảy ra lỗi không xác định trên máy chủ.';

  console.error(`[ERROR ${statusCode}] ${message}`);

  if (statusCode === 400) {
    return res.status(400).render('index', {
      title: 'Tính điểm học tập - Lỗi nhập liệu',
      errorMessage: message,
      formData: req.body || {},
      result: null,
    });
  }

  return res.status(statusCode).render('error', {
    title: `Lỗi ${statusCode}`,
    statusCode,
    message,
  });
};
```
- **Chức năng xử lý:**
  - Đây là Error-Handling Middleware chuẩn **4 tham số** `(err, req, res, next)` của Express.
  - Nếu là lỗi `400` (lỗi nhập liệu từ `validateScore` gửi qua): giữ người dùng ở lại trang `index.pug`, hiển thị khung cảnh báo lỗi và giữ nguyên các giá trị vừa nhập.
  - Nếu là lỗi `404` hoặc `500`: chuyển hướng hiển thị trang `error.pug` kèm mã lỗi.

---

#### 5. Tiếp nhận POST, tính điểm trọng số 20% - 30% - 50% & xếp loại (`routes/scoreRoutes.js`)

**Đoạn code 13 — Hàm xếp loại học tập:**
```javascript
const classifyScore = (average) => {
  if (average >= 9.0) return { label: 'Xuất sắc', rankClass: 'rank-excellent' };
  if (average >= 8.0) return { label: 'Giỏi', rankClass: 'rank-good' };
  if (average >= 6.5) return { label: 'Khá', rankClass: 'rank-fair' };
  if (average >= 5.0) return { label: 'Trung bình', rankClass: 'rank-average' };
  return { label: 'Yếu', rankClass: 'rank-weak' };
};
```
- **Chức năng xử lý:** Nhận điểm trung bình đã tính, trả về tên xếp loại học tập và tên class CSS để tô màu nhãn xếp loại tương ứng.

**Đoạn code 14 — Route GET hiển thị form ban đầu:**
```javascript
router.get('/', (req, res) => {
  res.render('index', {
    title: 'Tính điểm học tập',
    formData: {},
    result: null,
    errorMessage: null,
  });
});
```
- **Chức năng xử lý:** Khi người dùng mới vào trang chủ (`/`), render giao diện `index.pug` với form trống và chưa hiển thị kết quả hay thông báo lỗi.

**Đoạn code 15 — Route POST tính điểm trung bình theo trọng số:**
```javascript
router.post('/tinh-diem', validateScore, (req, res, next) => {
  try {
    const { fullName, regularScore, midtermScore, finalScore } = req.validatedData;

    const rawAverage = regularScore * 0.2 + midtermScore * 0.3 + finalScore * 0.5;
    const average = Number(rawAverage.toFixed(2));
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
    next(error);
  }
});
```
- **Chức năng xử lý:**
  - Gắn `validateScore` làm middleware trung gian trước khi hàm tính toán chạy.
  - Tính điểm trung bình theo đúng công thức trọng số: `Điểm TX * 20% + Điểm GK * 30% + Điểm CK * 50%` và làm tròn 2 chữ số thập phân bằng `toFixed(2)`.
  - Gọi `classifyScore(average)` để lấy xếp loại rồi render lại `index.pug` kèm kết quả.
  - Khối `try ... catch` đảm bảo nếu có lỗi bất ngờ sẽ đẩy qua `next(error)` để `errorHandler` xử lý.

---

### 1.3. Ảnh chạy các bước và kết quả trên Localhost

1. **Chạy server trên Terminal (`npm run dev`):**
   ![Chạy server localhost](link-anh-1.png)

2. **Kiểm tra Middleware bắt lỗi dữ liệu đầu vào (bỏ trống họ tên / nhập điểm > 10):**
   ![Kiểm tra lỗi validation](link-anh-2.png)

3. **Kết quả tính điểm trung bình và xếp loại thành công trên Localhost:**
   ![Kết quả thành công](link-anh-3.png)

---

## Phần 2: Triển khai lên Free Host & Cập nhật qua GitHub

### 2.1. Đẩy mã nguồn lên GitHub theo đúng cấu trúc yêu cầu
Tổ chức trên repo GitHub **`NodeJS`** theo cây thư mục `Bai04/Bt04`:
```powershell
git init
git add .
git commit -m "Hoan thanh Bai 04 - Ung dung tinh diem hoc tap"
git branch -M main
git remote add origin https://github.com/<ten-tai-khoan>/NodeJS.git
git push -u origin main
```

### 2.2. Cách triển khai lên Free Host (Render.com)
1. Truy cập [https://render.com](https://render.com) và đăng nhập bằng tài khoản GitHub.
2. Nhấn **New +** -> chọn **Web Service**.
3. Chọn repository **`NodeJS`** chứa bài làm.
4. Điền thông số cấu hình:
   - **Name:** `bt04-tinh-diem-hoc-tap`
   - **Root Directory:** `Bai04/Bt04` *(trỏ đúng vào thư mục chứa `package.json`)*
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`
5. Nhấn **Create Web Service** và chờ quá trình deploy hoàn tất (hiển thị trạng thái **Live**).

### 2.3. Cập nhật ứng dụng trên Hosting thông qua GitHub
Chỉnh sửa một nội dung nhỏ trên máy cá nhân (ví dụ: cập nhật dòng thông tin ở footer trong `views/layout.pug`), sau đó đẩy lên GitHub để Render tự động cập nhật lại trang web:
```powershell
git add .
git commit -m "Cap nhat giao dien footer lan 1"
git push origin main
```
![Cập nhật deploy tự động trên Render](link-anh-render-update.png)

### 2.4. Đường link ứng dụng đã triển khai thành công
- **Link ứng dụng Live:** `https://<ten-app-cua-ban>.onrender.com`
