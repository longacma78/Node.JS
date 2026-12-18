# BÀI 03: XÂY DỰNG HỆ THỐNG GIÁM SÁT TRUY CẬP BẰNG NODE.JS (EXPRESS)

- **Sinh viên thực hiện:** Nguyễn Thành Long
- **Lớp:** CD-CNTT18B
- **Môn học / Bài học:** Bài 4: Xây dựng web với nền tảng Express (Express Framework)
- **Thư mục nộp bài (GitHub):** `NodeJS/Bai04/Bt03`

---

## 1. Giới thiệu & Yêu cầu bài thực hành

Ứng dụng web xây dựng trên nền tảng **Node.js + Express (v5.3.0)** mô phỏng hệ thống giám sát truy cập với các chức năng chính:
1. Xây dựng các tuyến đường (routes): `/`, `/news`, `/admin`, `/stats`.
2. Tạo Middleware ghi nhật ký (`accessLogger`): ghi lại **thời gian**, **phương thức HTTP**, **đường dẫn truy cập** và **mã trạng thái phản hồi**.
3. Tạo Middleware đếm số lượng yêu cầu (`requestCounter`): thống kê tổng số request gửi đến máy chủ và số lượt truy cập từng route.
4. Kiểm soát truy cập trang quản trị `/admin` (`adminAuth`) bằng mã truy cập giả lập (`admin123`).
5. Xử lý đầy đủ các trạng thái HTTP: **200 (OK)**, **403 (Forbidden)** và **404 (Not Found)**.
6. Quan sát **Server Logs** theo thời gian thực khi triển khai trên hosting.

### Cấu trúc thư mục dự án `Bt03`

```text
Bt03/
├── middleware/
│   └── monitor.js        # Chứa accessLogger, requestCounter, adminAuth & dữ liệu thống kê
├── public/
│   └── css/
│       └── style.css     # Giao diện CSS của hệ thống
├── routes/
│   └── index.js          # Xử lý các trang /, /news, /stats, /admin
├── .gitignore            # Bỏ qua node_modules/ và .env khi đẩy lên GitHub
├── app.js                # File khởi chạy chính, cấu hình Express, Middleware và lỗi 404
├── package.json          # Khai báo thông tin dự án, scripts "start" và Express 5.3.0
└── README.md             # Tài liệu mô tả và báo cáo kết quả thực hành
```

---

## 2. Giải thích chi tiết cách code hoạt động (Theo từng file)

### A. File `middleware/monitor.js` – Tầng Middleware giám sát & kiểm soát truy cập
- **Biến `ADMIN_KEY` & `monitorData`:**
  - `ADMIN_KEY`: Lưu mã truy cập giả lập mặc định là `'admin123'` (hoặc lấy từ biến môi trường `process.env.ADMIN_KEY`).
  - `monitorData`: Lưu trữ bộ đếm tổng yêu cầu (`totalRequests`), số lượng theo từng mã trạng thái (`statusCounts`: 200, 403, 404), số lượt theo đường dẫn (`routeCounts`) và mảng nhật ký (`logs`, tối đa 50 bản ghi gần nhất).
- **`accessLogger(req, res, next)`:**
  - Lấy thời gian hiện tại theo múi giờ Việt Nam (`Asia/Ho_Chi_Minh`).
  - Dùng `res.on('finish', ...)` để chờ phản hồi hoàn tất, lấy chính xác `res.statusCode` (200, 403 hoặc 404), lưu vào `monitorData.logs` và in ra `console.log` theo định dạng:
    `[Thời gian] METHOD /duong-dan -> HTTP <status>`
  - Nhờ `console.log`, quản trị viên có thể theo dõi trực tiếp trên Terminal (localhost) và trên **Server Logs** (hosting).
- **`requestCounter(req, res, next)`:**
  - Tăng `monitorData.totalRequests` lên 1 mỗi khi có yêu cầu hợp lệ gửi đến máy chủ (bỏ qua `/favicon.ico`) và cộng dồn số lượt vào `monitorData.routeCounts[req.path]`.
- **`adminAuth(req, res, next)`:**
  - Kiểm tra mã truy cập từ query string (`req.query.key`) hoặc header (`req.headers['x-access-key']`).
  - Nếu khớp `ADMIN_KEY`, gọi `next()` cho phép vào trang `/admin`.
  - Nếu thiếu hoặc sai mã, trả về **HTTP 403 Forbidden** kèm giao diện thông báo từ chối truy cập và form nhập mã.

### B. File `routes/index.js` – Xử lý các trang `/`, `/news`, `/stats`, `/admin`
- **`renderLayout(title, activePath, content)`:** Hàm dùng chung tạo khung HTML chuẩn (thanh điều hướng navbar, vùng nội dung và footer), liên kết tới `/css/style.css`.
- **`GET /`:** Trả về **HTTP 200**, hiển thị trang chủ giới thiệu hệ thống và các nút kiểm thử nhanh (`/news`, `/stats`, `/admin` không mã, `/admin?key=admin123`, đường dẫn sai 404).
- **`GET /news`:** Trả về **HTTP 200**, hiển thị danh sách tin tức minh họa.
- **`GET /stats`:** Trả về **HTTP 200**, đọc dữ liệu từ `monitorData` để hiển thị:
  - Tổng số yêu cầu gửi đến máy chủ.
  - Thống kê số lượt phản hồi theo mã `200`, `403`, `404`.
  - Bảng thống kê theo từng đường dẫn và bảng nhật ký truy cập gần nhất.
- **`GET /admin`:** Gắn middleware `adminAuth` trước khi xử lý route. Nếu hợp lệ, trả về **HTTP 200** hiển thị trang quản trị và toàn bộ nhật ký giám sát gần nhất.

### C. File `app.js` – File khởi chạy chính của ứng dụng
- Cấu hình cổng `const PORT = process.env.PORT || 3000;` để tương thích cả localhost lẫn môi trường cloud hosting.
- Gắn `express.static(path.join(__dirname, 'public'))` **trước** các middleware giám sát để tránh việc tải file CSS làm tăng gấp đôi số lượt đếm request.
- Gắn tuần tự `accessLogger` và `requestCounter` cho toàn bộ ứng dụng.
- Gắn router `mainRoutes` tại đường dẫn gốc `'/'`.
- Middleware cuối cùng bắt mọi đường dẫn không khớp các route trên và trả về **HTTP 404 Not Found**.

---

## 3. Phần 1: Thực hiện và chạy trên máy cá nhân (Localhost)

### 3.1. Các lệnh thực hiện trong Terminal (PowerShell)

```powershell
# 1. Tạo cấu trúc thư mục và các file của Bt03
New-Item -ItemType Directory -Force -Path "Bt03\middleware", "Bt03\routes", "Bt03\public\css"
New-Item -ItemType File -Force -Path "Bt03\middleware\monitor.js", "Bt03\routes\index.js", "Bt03\public\css\style.css", "Bt03\.gitignore", "Bt03\app.js", "Bt03\README.md"

# 2. Di chuyển vào thư mục Bt03, khởi tạo package.json và cài đặt Express
cd Bt03
npm init -y
npm install express

# 3. Chạy ứng dụng trên Localhost (sau khi thêm "start": "node app.js" vào package.json)
npm start
```

### 3.2. Các bước kiểm thử và kết quả trên Localhost

Sau khi chạy `npm start`, Terminal thông báo: `Server đang chạy tại http://localhost:3000`. Tiến hành kiểm thử từng chức năng trên trình duyệt:

1. **Bước 1 – Chạy server trong Terminal & truy cập Trang chủ (`http://localhost:3000/`) [HTTP 200]:**
   - Kết quả: Hiển thị giao diện Trang chủ cùng các nút điều hướng kiểm thử.
   > *(Chèn ảnh chụp bước khởi chạy Terminal & Trang chủ localhost tại đây)*

2. **Bước 2 – Truy cập Trang Tin tức (`http://localhost:3000/news`) [HTTP 200]:**
   - Kết quả: Hiển thị danh sách các bài viết hệ thống với trạng thái `HTTP 200 OK`.
   > *(Chèn ảnh chụp trang `/news` tại đây)*

3. **Bước 3 – Kiểm soát truy cập Trang Quản trị khi chưa có mã (`http://localhost:3000/admin`) [HTTP 403]:**
   - Kết quả: Hệ thống chặn truy cập, trả về mã `HTTP 403 Forbidden` và hiển thị form yêu cầu nhập mã truy cập.
   > *(Chèn ảnh chụp trang `/admin` bị lỗi 403 tại đây)*

4. **Bước 4 – Truy cập Trang Quản trị với mã hợp lệ (`http://localhost:3000/admin?key=admin123`) [HTTP 200]:**
   - Kết quả: Xác thực thành công, trả về `HTTP 200 OK` và hiển thị bảng nhật ký giám sát.
   > *(Chèn ảnh chụp trang `/admin` đăng nhập thành công tại đây)*

5. **Bước 5 – Truy cập đường dẫn không tồn tại (`http://localhost:3000/khong-ton-tai`) [HTTP 404]:**
   - Kết quả: Hệ thống xử lý lỗi và trả về trang thông báo `HTTP 404 Not Found`.
   > *(Chèn ảnh chụp trang lỗi 404 tại đây)*

6. **Bước 6 – Xem trang Thống kê (`http://localhost:3000/stats`) & Nhật ký Terminal:**
   - Kết quả: Trang `/stats` cập nhật chính xác tổng số yêu cầu, bộ đếm 200/403/404 và nhật ký truy cập; cửa sổ Terminal ghi lại đầy đủ thời gian, phương thức HTTP, đường dẫn và mã trạng thái.
   > *(Chèn ảnh chụp kết quả trang `/stats` và ảnh Terminal ghi log tại đây)*

---

## 4. Phần 2: Triển khai trên Free Host và quan sát Server Logs

### 4.1. Đẩy mã nguồn lên GitHub theo đúng cấu trúc
Đẩy thư mục `Bt03` lên repository GitHub theo cấu trúc yêu cầu: `NodeJS/Bai04/Bt03`.

```powershell
git add .
git commit -m "Hoan thanh Bai 03 - He thong giam sat truy cap"
git push origin main
```

### 4.2. Các bước triển khai trên Free Host (Render.com)
1. Truy cập [https://render.com](https://render.com) và đăng nhập bằng tài khoản GitHub.
2. Chọn **New +** -> **Web Service**.
3. Kết nối tới repository **`NodeJS`** trên GitHub.
4. Cấu hình các thông số triển khai:
   - **Name:** `bai04-bt03-access-monitor` (hoặc tên tùy chọn)
   - **Region:** Singapore (hoặc gần nhất)
   - **Branch:** `main`
   - **Root Directory:** `Bai04/Bt03`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`
5. Nhấn **Create Web Service** và đợi hệ thống build hoàn tất đến khi trạng thái chuyển sang **Live**.

### 4.3. Quan sát Server Logs khi người dùng truy cập ứng dụng
- Trên bảng điều khiển của Render, mở mục **Logs** để xem log máy chủ theo thời gian thực.
- Khi người dùng truy cập các đường dẫn trên web đã deploy (`/`, `/news`, `/admin`, `/admin?key=admin123`, `/stats`, `/duong-dan-sai`), Render Server Logs ghi nhận đầy đủ từng lượt truy cập:
  - Thời gian thực hiện
  - Phương thức HTTP (`GET`)
  - Đường dẫn truy cập (`/`, `/news`, `/admin`, ...)
  - Mã trạng thái trả về (`HTTP 200`, `HTTP 403`, `HTTP 404`)

> *(Chèn ảnh chụp màn hình **Server Logs** trên Render khi có người dùng truy cập các trang 200, 403, 404 tại đây)*

### 4.4. Đường link ứng dụng đã triển khai thành công
- **Link ứng dụng (Render):** `https://<ten-dich-vu-cua-ban>.onrender.com`
- **Link trang thống kê:** `https://<ten-dich-vu-cua-ban>.onrender.com/stats`
- **Link trang quản trị (có mã):** `https://<ten-dich-vu-cua-ban>.onrender.com/admin?key=admin123`
