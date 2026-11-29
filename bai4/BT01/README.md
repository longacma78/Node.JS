# BÀI 01: XÂY DỰNG WEBSITE GIỚI THIỆU CÁ NHÂN BẰNG NODE.JS

## 1. Thông tin sinh viên

- **Họ và tên:** Nguyễn Thành Long
- **Bài thực hành:** Bài 01 – Xây dựng website giới thiệu cá nhân
- **Công nghệ sử dụng:** Node.js, Express.js, HTML, CSS
- **Công cụ thực hiện:** Visual Studio Code, PowerShell, GitHub và trình duyệt web

---

## 2. Giới thiệu bài thực hành

Trong bài thực hành này, em xây dựng một website giới thiệu cá nhân bằng Node.js kết hợp với Express.js.

Website được thiết kế nhằm giới thiệu thông tin cá nhân, kỹ năng, sở thích và cung cấp biểu mẫu liên hệ. Giao diện sử dụng HTML và CSS với phong cách hiện đại, bố cục rõ ràng và dễ sử dụng.

## 3. Mục tiêu bài thực hành

- Làm quen với môi trường lập trình Node.js.
- Biết cách khởi tạo một dự án Node.js.
- Biết cách cài đặt và sử dụng Express.js.
- Biết cách tổ chức các file trong dự án.
- Biết cách xây dựng các đường dẫn bằng Express Router.
- Biết cách sử dụng phương thức GET và POST.
- Biết cách thiết kế giao diện website bằng CSS.
- Biết cách khởi chạy và kiểm tra website trên trình duyệt.
- Biết cách đưa mã nguồn lên GitHub.

---

## 4. Các bước thực hiện

### Bước 1: Kiểm tra Node.js và npm

Mở PowerShell hoặc Terminal và nhập hai lệnh:

```bash
node -v
npm -v
```

**Giải thích:**

- `node -v`: Kiểm tra phiên bản Node.js.
- `npm -v`: Kiểm tra phiên bản npm.

**Kết quả:** Terminal hiển thị phiên bản Node.js và npm đã được cài đặt trên máy tính.

### Bước 2: Tạo thư mục dự án

Sử dụng PowerShell để tạo thư mục dự án:

```powershell
mkdir BT01
cd BT01
```

**Giải thích:**

- `mkdir BT01`: Tạo thư mục có tên BT01.
- `cd BT01`: Di chuyển vào thư mục BT01.

**Kết quả:** Đã tạo được thư mục chứa mã nguồn của website.

### Bước 3: Khởi tạo dự án Node.js

Nhập lệnh:

```bash
npm init -y
```

**Giải thích:**

Lệnh này khởi tạo dự án Node.js và tạo file `package.json` để quản lý thông tin dự án, thư viện và các lệnh chạy ứng dụng.

**Kết quả:** Xuất hiện file `package.json` trong thư mục dự án.

### Bước 4: Cài đặt Express.js

Nhập lệnh:

```bash
npm install express
```

**Giải thích:**

Express.js là framework của Node.js, hỗ trợ xây dựng máy chủ web và quản lý các đường dẫn của website.

**Kết quả:** Dự án được cài đặt Express.js, xuất hiện thư mục `node_modules` và file `package-lock.json`.

### Bước 5: Tạo các file của dự án

Tiến hành tạo các file cần thiết:

- `app.js`: File khởi chạy máy chủ.
- `index.js`: File khai báo các đường dẫn website.
- `style.css`: File định dạng giao diện.
- `package.json`: File quản lý thông tin dự án và thư viện.
- `README.md`: File mô tả bài thực hành.
- `.gitignore`: File khai báo những nội dung không cần đưa lên GitHub.

**Kết quả:** Các file cần thiết cho quá trình xây dựng website đã được tạo.

### Bước 6: Xây dựng file app.js

Tạo file `app.js` và viết mã nguồn khởi tạo ứng dụng Express.

**Các nội dung thực hiện:**

- Khởi tạo ứng dụng Express.
- Cấu hình sử dụng tài nguyên tĩnh.
- Kết nối các đường dẫn của website.
- Cấu hình xử lý trang không tồn tại.
- Khởi chạy máy chủ bằng cổng 3000 hoặc cổng được cấu hình.

**Kết quả:** Hoàn thành file chính dùng để khởi chạy website.

### Bước 7: Xây dựng file index.js

Tạo file `index.js` để khai báo các đường dẫn của website.

Các trang chính gồm:

| Đường dẫn  | Chức năng        |
| ---------- | ---------------- |
| `/`        | Trang chủ        |
| `/about`   | Trang giới thiệu |
| `/skills`  | Trang kỹ năng    |
| `/hobbies` | Trang sở thích   |
| `/contact` | Trang liên hệ    |

**Xử lý biểu mẫu liên hệ:**

- GET: Hiển thị biểu mẫu liên hệ.
- POST: Tiếp nhận và xử lý thông tin được gửi từ biểu mẫu.

**Kết quả:** Website có các đường dẫn riêng biệt cho từng nội dung.

### Bước 8: Thiết kế giao diện bằng CSS

Tạo file `style.css` và viết các quy tắc định dạng giao diện website.

**Các nội dung thiết kế:**

- Màu sắc và bố cục tổng thể.
- Thanh điều hướng giữa các trang.
- Phần nội dung giới thiệu cá nhân.
- Các khu vực hiển thị kỹ năng và sở thích.
- Biểu mẫu liên hệ.
- Chân trang website.
- Giao diện tương thích với nhiều kích thước màn hình.

**Kết quả:** Website có giao diện thống nhất, rõ ràng và dễ sử dụng.

### Bước 9: Cấu hình lệnh chạy trong package.json

Thêm lệnh chạy ứng dụng vào phần `scripts` trong file `package.json`:

```json
"scripts": {
  "start": "node app.js"
}
```

**Giải thích:**

Lệnh `npm start` sẽ thực thi file `app.js` để khởi chạy máy chủ.

**Kết quả:** Có thể khởi chạy dự án bằng lệnh `npm start`.

### Bước 10: Khởi chạy website

Mở Terminal tại thư mục dự án và nhập:

```bash
npm start
```

Sau khi máy chủ khởi động thành công, mở trình duyệt và truy cập:

```text
http://localhost:3000
```

**Kết quả:** Website được khởi chạy và hiển thị trên trình duyệt.

---

## 5. Kết quả chạy chương trình

Sau khi hoàn thành các bước xây dựng và cấu hình, website giới thiệu cá nhân đã hoạt động trên trình duyệt.

Dưới đây là 5 ảnh chụp màn hình kết quả chạy chương trình.

### Hình 1. Kết quả giao diện website

```
<img width="1283" height="602" alt="Screenshot 2026-11-29 072828" src="https://github.com/user-attachments/assets/c80d8b3c-4d4d-44b4-a575-48ce8a214b4c" />

```

### Hình 2. Kết quả giao diện website

```
<img width="1006" height="312" alt="Screenshot 2026-11-29 072840" src="https://github.com/user-attachments/assets/027bd1d0-d001-4c9a-88bb-abd7a0ee113d" />

```

### Hình 3. Kết quả giao diện website

```
<img width="1056" height="357" alt="Screenshot 2026-11-29 072846" src="https://github.com/user-attachments/assets/3a01188e-f4ac-4042-8a8e-d3e52a83dcc8" />

```

### Hình 4. Kết quả giao diện website

```
 <img width="1123" height="272" alt="Screenshot 2026-11-29 072854" src="https://github.com/user-attachments/assets/fe376418-f677-4b6f-8895-4f1965eaea19" />

```

### Hình 5. Kết quả giao diện website

```
─ <img width="1077" height="495" alt="Screenshot 2026-11-29 072908" src="https://github.com/user-attachments/assets/2b5d1854-f2f7-4536-888e-888f47afbf83" />

```

---

## 6. Kiểm tra các chức năng

Sau khi chạy chương trình, tiến hành kiểm tra các chức năng của website:

| STT | Chức năng                        | Kết quả mong đợi            |
| --- | -------------------------------- | --------------------------- |
| 1   | Truy cập trang chủ               | Hiển thị nội dung trang chủ |
| 2   | Truy cập trang giới thiệu        | Hiển thị thông tin cá nhân  |
| 3   | Truy cập trang kỹ năng           | Hiển thị các kỹ năng        |
| 4   | Truy cập trang sở thích          | Hiển thị các sở thích       |
| 5   | Truy cập trang liên hệ           | Hiển thị biểu mẫu liên hệ   |
| 6   | Gửi biểu mẫu liên hệ             | Tiếp nhận và xử lý dữ liệu  |
| 7   | Truy cập đường dẫn không tồn tại | Hiển thị trang lỗi 404      |

## 7. Cách chạy chương trình

Để chạy lại website trên máy tính, thực hiện các bước sau:

**Bước 1:** Mở thư mục dự án bằng Visual Studio Code.

**Bước 2:** Mở Terminal tại thư mục dự án.

**Bước 3:** Cài đặt các thư viện cần thiết:

```bash
npm install
```

**Bước 4:** Khởi chạy ứng dụng:

```bash
npm start
```

**Bước 5:** Mở trình duyệt và truy cập:

```text
http://localhost:3000
```

Để dừng máy chủ, nhấn `Ctrl + C` trong Terminal.

---

## 8. Kết luận

Qua bài thực hành, em đã tìm hiểu và thực hiện được các thao tác cơ bản trong quá trình xây dựng một website bằng Node.js và Express.js.

Em đã biết cách khởi tạo dự án, cài đặt thư viện Express.js, tổ chức các file, xây dựng các đường dẫn, xử lý biểu mẫu bằng phương thức GET và POST, thiết kế giao diện bằng CSS và khởi chạy website trên trình duyệt.

Bài thực hành giúp em củng cố kiến thức về Node.js và Express.js, đồng thời hiểu rõ hơn quy trình xây dựng một website giới thiệu cá nhân.

---

**Sinh viên thực hiện: Nguyễn Thành Long**
