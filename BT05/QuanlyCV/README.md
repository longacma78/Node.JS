# Bài 5: Xây dựng Hệ thống API & Web Quản Lý Công Việc (QuanlyCV)

Ứng dụng quản lý công việc hằng ngày xây dựng bằng **Node.js**, **Express**, **MongoDB (Mongoose)** theo mô hình **MVC** kết hợp giao diện Web trực quan.

---

## 📂 Chức năng các tập tin & đoạn mã trong dự án

| Tập tin | Chức năng thực hiện |
| :--- | :--- |
| `.env` | Lưu cấu hình biến môi trường: cổng chạy server (`PORT=5000`) và đường dẫn kết nối MongoDB (`MONGODB_URI`). |
| `config/db.js` | Chứa hàm `connectDB()` sử dụng `mongoose.connect()` để kết nối tới cơ sở dữ liệu MongoDB `quanly_cv`. |
| `models/Task.js` | Định nghĩa Schema `Task` gồm 5 trường (`title`, `description`, `dueDate`, `priority`, `status`) kèm luật kiểm tra dữ liệu hợp lệ (Validation) như bắt buộc nhập tiêu đề/thời hạn, giới hạn giá trị `enum`. |
| `controllers/taskController.js` | Chứa các hàm xử lý logic nghiệp vụ:<br>- `getAllTasks`: Lấy toàn bộ danh sách công việc và lọc theo `?status=...`, `?priority=...`.<br>- `getTaskById`: Kiểm tra định dạng ObjectId và xem chi tiết 1 công việc.<br>- `createTask`: Thêm mới công việc (trả về `201 Created`).<br>- `updateTask`: Cập nhật thông tin/trạng thái công việc (`runValidators: true`).<br>- `deleteTask`: Xóa công việc theo ID.<br>- Xử lý trả về đúng mã trạng thái HTTP (`200`, `201`, `400`, `404`, `500`). |
| `routes/taskRoutes.js` | Khai báo các đường dẫn API (`/api/tasks` và `/api/tasks/:id`) gắn với các hàm trong `taskController.js`. |
| `server.js` | File khởi chạy chính: kết nối DB, cấu hình middleware (`cors`, `express.json`, phục vụ file tĩnh `public/`), gắn router `/api/tasks` và xử lý lỗi JSON / route 404. |
| `seed.js` | Script tự động tạo database `quanly_cv` và thêm sẵn 8 công việc mẫu vào MongoDB để kiểm thử nhanh. |
| `public/index.html` | Giao diện Web hiện đại gọi các API `/api/tasks` bằng `fetch()` để hiển thị thống kê, tìm kiếm, lọc và thêm/sửa/xóa công việc trực quan. |

---

## PHẦN 1: Thực hiện và chạy kết quả trên máy cá nhân (Localhost)

### 1. Các lệnh thực hiện trong Terminal

**Bước 1: Tạo cấu trúc thư mục dự án và cài đặt thư viện**
```powershell
New-Item -ItemType Directory -Force -Path "NodeJS\Bai05\QuanlyCV\config", "NodeJS\Bai05\QuanlyCV\models", "NodeJS\Bai05\QuanlyCV\controllers", "NodeJS\Bai05\QuanlyCV\routes", "NodeJS\Bai05\QuanlyCV\public"
cd NodeJS\Bai05\QuanlyCV
npm init -y
npm install express mongoose dotenv cors
npm install -D nodemon
```

**Bước 2: Tạo dữ liệu mẫu trong MongoDB**
```bash
npm run seed
```

**Bước 3: Khởi chạy Server Localhost**
```bash
npm run dev
```
Sau khi chạy thành công, truy cập ứng dụng tại: `http://localhost:5000`

---

### 2. Danh sách API đã xây dựng

| Method | Endpoint | Chức năng | Mã HTTP trả về |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/tasks` | Lấy danh sách toàn bộ công việc | `200`, `500` |
| `GET` | `/api/tasks/:id` | Xem chi tiết một công việc theo ID | `200`, `400`, `404`, `500` |
| `POST` | `/api/tasks` | Thêm công việc mới | `201`, `400`, `500` |
| `PUT` | `/api/tasks/:id` | Cập nhật công việc theo ID | `200`, `400`, `404`, `500` |
| `DELETE` | `/api/tasks/:id` | Xóa công việc theo ID | `200`, `400`, `404`, `500` |
| `GET` | `/api/tasks?status=completed` | Lọc danh sách công việc đã hoàn thành | `200`, `400`, `500` |
| `GET` | `/api/tasks?priority=high` | Lọc danh sách công việc mức ưu tiên cao | `200`, `400`, `500` |

---

### 3. Ảnh chạy các bước & kết quả cuối cùng trên Localhost

#### Bước 1: Tạo cấu trúc thư mục, cài đặt thư viện và kết nối MongoDB Compass
![Bước 1 - Cấu trúc thư mục và kết nối MongoDB](./ảnh/anh1.png)

#### Bước 2: Chạy lệnh seed dữ liệu và khởi chạy Server (`npm run dev`)
![Bước 2 - Chạy seed và khởi động server localhost](./ảnh/anh2.png)

#### Bước 3: Kiểm tra dữ liệu trong MongoDB Compass (`quanly_cv > tasks`)
![Bước 3 - Dữ liệu trong MongoDB Compass](./ảnh/anh3.png)

#### Bước 4: Kiểm thử API bằng Postman (GET / POST / PUT / DELETE)
![Bước 4 - Kiểm thử API CRUD bằng Postman](./ảnh/anh4.png)

#### Bước 5: Kiểm thử lọc công việc (`?status=completed` & `?priority=high`) trên Postman
![Bước 5 - Kiểm thử API lọc công việc](./ảnh/anh5.png)

#### Bước 6: Kiểm thử trường hợp dữ liệu không hợp lệ / không tìm thấy (400 Bad Request, 404 Not Found)
![Bước 6 - Kiểm thử mã lỗi 400 và 404 trên Postman](./ảnh/anh6.png)

#### Bước 7: Kết quả giao diện Web hoàn chỉnh chạy trên Localhost (`http://localhost:5000`)
![Bước 7 - Giao diện Web quản lý công việc](./ảnh/anh7.png)

---

## PHẦN 2: Triển khai ứng dụng lên Free Host

### 1. Nền tảng sử dụng
- **Database Cloud:** MongoDB Atlas (gói M0 miễn phí).
- **Web Hosting Backend + Frontend:** Render.com (gói Free Web Service).

### 2. Các bước triển khai
1. **Tạo cơ sở dữ liệu trên MongoDB Atlas:**
   - Tạo tài khoản MongoDB Atlas và khởi tạo Cluster miễn phí (`M0`).
   - Vào **Database Access** tạo tài khoản kết nối; vào **Network Access** chọn `Allow Access from Anywhere (0.0.0.0/0)`.
   - Lấy chuỗi kết nối (Connection String), ví dụ: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/quanly_cv`.
2. **Đẩy mã nguồn lên GitHub:**
   - Push mã nguồn lên repository `NodeJS` theo đúng cấu trúc `Bai05/QuanlyCV` (không đẩy `node_modules` và `.env` nhờ file `.gitignore`).
3. **Triển khai lên Render.com:**
   - Đăng nhập [Render](https://render.com) → chọn **New +** → **Web Service** → liên kết với repo GitHub `NodeJS`.
   - Cấu hình thông số:
     - **Root Directory:** `Bai05/QuanlyCV`
     - **Build Command:** `npm install`
     - **Start Command:** `npm start`
   - Vào mục **Environment Variables** thêm biến:
     - `MONGODB_URI` = *(chuỗi kết nối MongoDB Atlas ở bước 1)*
   - Nhấn **Deploy Web Service** và chờ hệ thống build hoàn tất.

### 3. Kết quả triển khai
- **Đường link ứng dụng đã triển khai thành công:** *(Dán link Render của bạn vào đây, ví dụ: `https://quanlycv-bai05.onrender.com`)*
- **Ảnh minh họa ứng dụng chạy trên Host:**

![Kết quả triển khai trên Free Host](./ảnh/anh8.png)