# BÀI 01: XÂY DỰNG WEBSITE GIỚI THIỆU CÁ NHÂN BẰNG NODE.JS

## 1. THÔNG TIN SINH VIÊN

- **Họ và tên:** Nguyễn Thành Long
- **Môn học:** Lập trình Node.js
- **Tên bài thực hành:** Bài 01 – Xây dựng website giới thiệu cá nhân
- **Tên thư mục dự án:** BT01

---

## 2. MỤC TIÊU BÀI THỰC HÀNH

Thông qua bài thực hành, em thực hiện xây dựng một website giới thiệu cá nhân sử dụng Node.js và Express.js.

Các mục tiêu cần đạt được:

- Tìm hiểu cách tạo một dự án Node.js.
- Biết cách cài đặt và sử dụng thư viện Express.js.
- Biết cách tổ chức thư mục và các file trong dự án.
- Biết cách tạo các đường dẫn (routes) cho website.
- Biết cách xây dựng giao diện bằng HTML và CSS.
- Biết cách khởi chạy website trên máy tính.
- Biết cách kiểm tra kết quả hoạt động của website.

---

## 3. CÔNG NGHỆ SỬ DỤNG

| Công nghệ | Công dụng |
|---|---|
| Node.js | Môi trường chạy JavaScript phía máy chủ |
| Express.js | Xây dựng máy chủ và xử lý đường dẫn |
| HTML5 | Xây dựng cấu trúc nội dung website |
| CSS3 | Thiết kế giao diện website |
| JavaScript | Xử lý các chức năng của website |
| Visual Studio Code | Viết và quản lý mã nguồn |

---

# 4. CÁC BƯỚC THỰC HIỆN

## Bước 1: Cài đặt và kiểm tra Node.js

**Mục đích:** Cài đặt môi trường Node.js để có thể chạy chương trình JavaScript phía máy chủ.

Truy cập trang web chính thức:

https://nodejs.org/

Tải phiên bản phù hợp với máy tính và tiến hành cài đặt.

Sau khi cài đặt, mở Visual Studio Code và chọn Terminal → New Terminal.

Nhập lệnh kiểm tra phiên bản Node.js:

```powershell
node -v
```

Tiếp tục kiểm tra npm:

```powershell
npm -v
```

**Giải thích:**
- `node -v`: Kiểm tra phiên bản Node.js đã cài đặt.
- `npm -v`: Kiểm tra phiên bản trình quản lý thư viện npm.

**Kết quả mong đợi:** Terminal hiển thị số phiên bản Node.js và npm. Điều này cho biết môi trường lập trình đã sẵn sàng.

**Hình 1: Kết quả kiểm tra Node.js và npm**

![Kiểm tra Node.js và npm](screenshots/buoc-1-kiem-tra-node.png)

## Bước 2: Tạo thư mục dự án

**Mục đích:** Tạo thư mục để lưu trữ toàn bộ mã nguồn của website.

Mở PowerShell trong Visual Studio Code và nhập lệnh:

```powershell
cd "D:\CD-CNTT18B\Nguyen Thanh Long"
```

Tạo thư mục dự án:

```powershell
mkdir BT01
```

Di chuyển vào thư mục vừa tạo:

```powershell
cd BT01
```

**Giải thích:**
- `cd`: Di chuyển đến thư mục được chỉ định.
- `mkdir`: Tạo một thư mục mới.
- `cd BT01`: Truy cập vào thư mục dự án.

**Kết quả mong đợi:** Đã tạo được thư mục `BT01` để bắt đầu xây dựng website.

**Hình 2: Kết quả tạo thư mục dự án**

![Tạo thư mục BT01](screenshots/buoc-2-tao-thu-muc.png)

## Bước 3: Khởi tạo dự án Node.js

**Mục đích:** Tạo file cấu hình `package.json` để quản lý thông tin và các thư viện của dự án.

Tại Terminal, bảo đảm đang ở trong thư mục `BT01`, sau đó nhập lệnh:

```powershell
npm init -y
```

**Giải thích:**

- `npm init`: Khởi tạo một dự án Node.js mới.
- `-y`: Tự động chấp nhận các thông tin mặc định.

Sau khi thực hiện, npm sẽ tự động tạo file `package.json`.

**Kết quả mong đợi:** Trong thư mục BT01 xuất hiện file `package.json` chứa thông tin cấu hình dự án.

**Hình 3: Kết quả khởi tạo dự án Node.js**

![Khởi tạo package.json](screenshots/buoc-3-khoi-tao-nodejs.png)

## Bước 4: Cài đặt thư viện Express.js

**Mục đích:** Cài đặt Express.js để hỗ trợ xây dựng máy chủ và xử lý các yêu cầu truy cập website.

Nhập lệnh:

```powershell
npm install express
```

**Giải thích:**

- `npm install`: Cài đặt thư viện cho dự án.
- `express`: Tên thư viện cần cài đặt.

Sau khi cài đặt, dự án sẽ có thêm thư mục `node_modules` và file `package-lock.json`.

**Kết quả mong đợi:** Thư viện Express.js được cài đặt thành công và có thể sử dụng trong chương trình.

**Hình 4: Kết quả cài đặt Express.js**

![Cài đặt Express](screenshots/buoc-4-cai-express.png)

## Bước 5: Tạo cấu trúc thư mục và các file

**Mục đích:** Phân chia các thành phần của website thành những thư mục riêng để dễ quản lý và chỉnh sửa.

Cấu trúc dự án được tổ chức như sau:

```text
BT01/
│
├── app.js
├── package.json
├── package-lock.json
├── README.md
├── .gitignore
│
├── routes/
│   └── index.js
│
└── public/
    └── css/
        └── style.css
```

Các thư mục và file có nhiệm vụ:

- `app.js`: File chính dùng để khởi chạy máy chủ.
- `routes/index.js`: Khai báo các đường dẫn của website.
- `public/css/style.css`: Chứa các đoạn mã CSS để thiết kế giao diện.
- `package.json`: Quản lý thông tin và thư viện của dự án.
- `README.md`: Tài liệu hướng dẫn và giới thiệu dự án.

**Kết quả mong đợi:** Dự án được tổ chức thành các thư mục và file riêng biệt, thuận tiện cho việc xây dựng website.

**Hình 5: Cấu trúc thư mục dự án trong Visual Studio Code**

![Cấu trúc thư mục dự án](screenshots/buoc-5-cau-truc-thu-muc.png)

## Bước 6: Xây dựng chương trình chính app.js

**Mục đích:** Tạo máy chủ Express để website có thể hoạt động và tiếp nhận các yêu cầu từ trình duyệt.

Mở file `app.js` và viết chương trình khởi tạo Express, cấu hình thư mục chứa tài nguyên tĩnh, sử dụng routes và khởi chạy máy chủ tại cổng 3000.

Các thành phần chính:

- Import thư viện Express.
- Khởi tạo ứng dụng Express.
- Cấu hình middleware xử lý dữ liệu.
- Khai báo thư mục chứa CSS.
- Kết nối file routes.
- Khởi chạy máy chủ.

**Kết quả mong đợi:** File `app.js` được tạo và cấu hình để điều khiển hoạt động của toàn bộ website.

**Hình 6: Nội dung file app.js trong Visual Studio Code**

![Nội dung app.js](screenshots/buoc-6-file-app.png)

## Bước 7: Xây dựng các đường dẫn trong routes/index.js

**Mục đích:** Tạo các trang nội dung khác nhau cho website.

Trong file `routes/index.js`, sử dụng Express Router để khai báo các đường dẫn:

| Đường dẫn | Nội dung |
|---|---|
| `/` | Trang chủ |
| `/about` | Giới thiệu bản thân |
| `/skills` | Kỹ năng |
| `/hobbies` | Sở thích |
| `/contact` | Liên hệ |

Các trang được xây dựng với nội dung riêng và sử dụng chung bố cục giao diện.

Ngoài ra, trang liên hệ có xử lý dữ liệu biểu mẫu gửi từ người dùng.

**Kết quả mong đợi:** Website có thể truy cập các trang khác nhau thông qua từng đường dẫn.

**Hình 7: Nội dung file routes/index.js**

![Nội dung routes](screenshots/buoc-7-file-routes.png)

## Bước 8: Thiết kế giao diện bằng CSS

**Mục đích:** Tạo giao diện trực quan, đẹp mắt và dễ sử dụng cho website.

Trong file `public/css/style.css`, xây dựng các thành phần giao diện:

- Header và thanh điều hướng.
- Khu vực giới thiệu trang chủ.
- Các thẻ nội dung.
- Phần thông tin kỹ năng.
- Biểu mẫu liên hệ.
- Footer.
- Bố cục responsive cho màn hình nhỏ.

**Kết quả mong đợi:** Website có giao diện thống nhất, màu sắc hài hòa và dễ sử dụng.

**Hình 8: Nội dung file style.css**

![Nội dung CSS](screenshots/buoc-8-file-css.png)

## Bước 9: Cấu hình lệnh chạy trong package.json

**Mục đích:** Tạo lệnh `npm start` để khởi chạy website thuận tiện hơn.

Mở file `package.json`, kiểm tra phần scripts:

```json
"scripts": {
  "start": "node app.js"
}
```

**Giải thích:**

- `npm start`: Gọi lệnh chạy đã khai báo trong package.json.
- `node app.js`: Khởi chạy file chính của chương trình.

**Kết quả mong đợi:** Dự án có thể khởi chạy bằng lệnh `npm start`.

**Hình 9: Cấu hình package.json**

![Cấu hình package.json](screenshots/buoc-9-package-json.png)

## Bước 10: Khởi chạy website

**Mục đích:** Kiểm tra xem chương trình đã được xây dựng đúng và có thể hoạt động hay chưa.

Mở Terminal tại thư mục BT01 và nhập:

```powershell
npm start
```

Nếu chương trình hoạt động bình thường, Terminal sẽ hiển thị thông báo máy chủ đang chạy tại địa chỉ:

```text
http://localhost:3000
```

**Kết quả mong đợi:** Máy chủ Express được khởi động thành công và sẵn sàng tiếp nhận yêu cầu từ trình duyệt.

**Hình 10: Kết quả chạy npm start**

![Khởi chạy máy chủ](screenshots/buoc-10-khoi-chay-server.png)

## Bước 11: Truy cập và kiểm tra website trên trình duyệt

**Mục đích:** Kiểm tra giao diện thực tế và khả năng hoạt động của website.

Mở Google Chrome hoặc Microsoft Edge, nhập địa chỉ:

```text
http://localhost:3000
```

Website sẽ hiển thị trang chủ giới thiệu cá nhân.

Tiếp tục kiểm tra các đường dẫn:

```text
http://localhost:3000/about
http://localhost:3000/skills
http://localhost:3000/hobbies
http://localhost:3000/contact
```

**Kết quả mong đợi:** Các trang hiển thị đúng nội dung và có thể chuyển đổi qua lại bằng thanh điều hướng.

**Hình 11: Kết quả giao diện trang chủ**

![Trang chủ website](screenshots/buoc-11-trang-chu.png)

**Hình 12: Kết quả trang giới thiệu**

![Trang giới thiệu](screenshots/buoc-12-trang-gioi-thieu.png)

**Hình 13: Kết quả trang kỹ năng**

![Trang kỹ năng](screenshots/buoc-13-trang-ky-nang.png)

**Hình 14: Kết quả trang sở thích**

![Trang sở thích](screenshots/buoc-14-trang-so-thich.png)

**Hình 15: Kết quả trang liên hệ**

![Trang liên hệ](screenshots/buoc-15-trang-lien-he.png)

## Bước 12: Kiểm tra chức năng gửi biểu mẫu liên hệ

**Mục đích:** Kiểm tra khả năng tiếp nhận và xử lý thông tin từ người dùng.

Truy cập:

```text
http://localhost:3000/contact
```

Nhập thông tin vào các trường của biểu mẫu và nhấn nút gửi.

**Kết quả mong đợi:** Website tiếp nhận dữ liệu biểu mẫu và hiển thị thông báo theo nội dung đã lập trình.

**Hình 16: Kết quả kiểm tra biểu mẫu liên hệ**

![Kiểm tra biểu mẫu liên hệ](screenshots/buoc-16-kiem-tra-lien-he.png)

## Bước 13: Kiểm tra trang lỗi 404

**Mục đích:** Kiểm tra khả năng xử lý khi người dùng truy cập đường dẫn không tồn tại.

Trên trình duyệt, nhập một đường dẫn không có trong website, ví dụ:

```text
http://localhost:3000/khong-ton-tai
```

**Kết quả mong đợi:** Website hiển thị trang thông báo lỗi 404 thay vì bị lỗi chương trình.

**Hình 17: Kết quả kiểm tra lỗi 404**

![Kiểm tra lỗi 404](screenshots/buoc-17-loi-404.png)

---

## 5. KẾT QUẢ ĐẠT ĐƯỢC

Sau khi hoàn thành bài thực hành, em đã xây dựng được website giới thiệu cá nhân bằng Node.js và Express.js.

Các kết quả đạt được:

- Tạo và cấu hình thành công dự án Node.js.
- Cài đặt và sử dụng được thư viện Express.js.
- Tổ chức được cấu trúc thư mục dự án.
- Xây dựng được các trang giới thiệu cá nhân.
- Thiết kế được giao diện website bằng CSS.
- Khởi chạy website thành công trên localhost.
- Kiểm tra được chức năng liên hệ và xử lý lỗi 404.

---

## 6. KẾT LUẬN

Qua bài thực hành, em đã hiểu được quy trình cơ bản để xây dựng một website bằng Node.js và Express.js, từ bước khởi tạo dự án, cài đặt thư viện, tổ chức mã nguồn, thiết kế giao diện đến khởi chạy và kiểm tra website.

Bài thực hành giúp em củng cố kiến thức JavaScript, hiểu rõ hơn về cách hoạt động của Express.js và nâng cao kỹ năng xây dựng ứng dụng web.

---

## 7. THÔNG TIN THỰC HIỆN

- **Sinh viên thực hiện:** Nguyễn Thành Long
- **Tên bài thực hành:** Bài 01 – Xây dựng website giới thiệu cá nhân
- **Tên dự án:** BT01