# BÀI 02: XÂY DỰNG WEBSITE TRA CỨU SẢN PHẨM BẰNG NODE.JS (EXPRESS FRAMEWORK)

---

## 1. Cấu trúc thư mục dự án

```text
BT02/
├── data/
│   └── products.js         # Mảng dữ liệu 12 sản phẩm
├── public/
│   └── css/
│       └── style.css       # Giao diện CSS cho website
├── routes/
│   └── index.js            # Xử lý toàn bộ các đường dẫn (route) và giao diện HTML
├── .gitignore              # Bỏ qua node_modules khi đẩy lên GitHub
├── app.js                  # File khởi tạo và chạy server Express
├── package.json            # Thông tin dự án và thư viện express
└── README.md               # Báo cáo và giải thích code
```

---

## 2. Giải thích chi tiết cách code hoạt động (Theo từng file & số dòng)

### 2.1. Luồng chạy tổng thể của ứng dụng
1. Khi chạy lệnh `npm start`, Node.js thực thi file **`app.js`**.
2. **`app.js`** khởi tạo Express app, mở thư mục `public` để trình duyệt tải được file CSS (`/css/style.css`), sau đó chuyển toàn bộ request của người dùng sang bộ định tuyến **`routes/index.js`**.
3. **`routes/index.js`** lấy dữ liệu từ **`data/products.js`**, xử lý từng đường dẫn (`/products`, `/products/:id`, `/search`, `/filter`), tạo mã HTML hoàn chỉnh rồi trả về trình duyệt thông qua `res.send(...)`.
4. Nếu người dùng truy cập đường dẫn không tồn tại hoặc mã sản phẩm không có trong danh sách, hệ thống trả về mã lỗi `404` kèm thông báo lỗi thân thiện.

---

### 2.2. Giải thích chi tiết từng file và vị trí dòng code xử lý chức năng

#### A. File `data/products.js` — Tạo mảng dữ liệu sản phẩm
* **Dòng 1 – 14:** Khai báo mảng `products` gồm **12 sản phẩm**. Mỗi sản phẩm là một object chứa 4 thuộc tính theo yêu cầu đề bài:
  * `id`: Mã sản phẩm (ví dụ `'SP01'` đến `'SP12'`).
  * `name`: Tên sản phẩm.
  * `price`: Giá bán (kiểu số nguyên, đơn vị VNĐ).
  * `category`: Danh mục sản phẩm (`Laptop`, `Điện thoại`, `Phụ kiện`, `Âm thanh`, `Màn hình`, `Linh kiện`, `Máy tính bảng`).
* **Dòng 16:** `module.exports = products;` xuất mảng dữ liệu để file `routes/index.js` có thể `require` và sử dụng.

---

#### B. File `app.js` — Khởi chạy Server & Cấu hình hệ thống
* **Dòng 1 – 3:** Import thư viện `express`, module `path` (xử lý đường dẫn thư mục) và router chính từ `./routes/index`.
* **Dòng 5 – 6:** Tạo đối tượng `app = express()` và thiết lập cổng chạy `PORT = process.env.PORT || 3000` (ưu tiên cổng của Free Host khi deploy, nếu chạy máy cá nhân sẽ dùng cổng `3000`).
* **Dòng 8:** `app.use(express.static(path.join(__dirname, 'public')));` — Cấu hình Express phục vụ các file tĩnh trong thư mục `public` (giúp thẻ `<link rel="stylesheet" href="/css/style.css" />` hoạt động).
* **Dòng 9:** `app.use('/', indexRouter);` — Gắn toàn bộ các route xử lý sản phẩm vào đường dẫn gốc `/`.
* **Dòng 11 – 30:** Middleware xử lý lỗi **404 Not Found** khi người dùng nhập đường dẫn không hợp lệ (không khớp bất kỳ route nào ở trên), trả về `res.status(404)` kèm nút quay về `/products`.
* **Dòng 32 – 34:** `app.listen(PORT, ...)` — Mở cổng server và in thông báo `Server đang chạy tại: http://localhost:3000/products` ra Terminal.

---

#### C. File `routes/index.js` — Xử lý các chức năng chính của Website

**1. Các hàm hỗ trợ giao diện và định dạng dữ liệu (Dòng 1 – 102):**
* **Dòng 1 – 3:** Khai báo `express.Router()` và nạp mảng `products` từ `../data/products`.
* **Dòng 5 – 10 (`formatPrice`):** Dùng `Intl.NumberFormat('vi-VN', ...)` để chuyển số tiền (ví dụ `15500000`) thành định dạng tiền Việt Nam (`15.500.000 ₫`).
* **Dòng 12 – 19 (`escapeHtml`):** Chuyển đổi các ký tự đặc biệt (`&`, `<`, `>`, `"`, `'`) thành HTML entity để tránh vỡ giao diện và phòng chống lỗi XSS khi hiển thị từ khóa người dùng nhập vào.
* **Dòng 21 – 61 (`renderPage`):** Tạo khung HTML chuẩn cho website gồm:
  * **Dòng 29:** Nhúng file giao diện `/css/style.css`.
  * **Dòng 32 – 37:** Thanh `<header>` hiển thị tiêu đề website và nút quay về `/products`.
  * **Dòng 41 – 44:** Form **Tìm kiếm theo tên** (`action="/search" method="GET"`, ô input `name="name"`). Khi bấm nút "Tìm kiếm", trình duyệt tự gửi yêu cầu đến `/search?name=...`.
  * **Dòng 46 – 49:** Form **Lọc theo giá** (`action="/filter" method="GET"`, ô input `name="maxPrice"`). Khi bấm nút "Lọc theo giá", trình duyệt tự gửi yêu cầu đến `/filter?maxPrice=...`.
* **Dòng 63 – 102 (`renderProductList`):**
  * **Dòng 64 – 71:** Kiểm tra nếu mảng kết quả rỗng (`list.length === 0`) thì hiển thị thông báo **"Không tìm thấy! Không có sản phẩm nào phù hợp"** và nút quay lại `/products`.
  * **Dòng 73 – 81:** Dùng `.map()` lặp qua từng sản phẩm để tạo các dòng `<tr>` trong bảng, trong đó **dòng 79** gắn link xem chi tiết `/products/${p.id}` cho từng sản phẩm.

**2. Chức năng trang chủ tự chuyển hướng (Dòng 105 – 107):**
* **Dòng 105 – 107:** `router.get('/', ...)` dùng `res.redirect('/products')` để khi người dùng vào trang gốc `/` sẽ tự động chuyển sang `/products`.

**3. Chức năng hiển thị danh sách sản phẩm `/products` (Dòng 110 – 114):**
* **Dòng 110 – 114:** Route `GET /products` gọi hàm `renderProductList(products, 'Tất cả sản phẩm')` để lấy toàn bộ 12 sản phẩm trong mảng `products`, đưa vào khung `renderPage(...)` và trả về trình duyệt qua `res.send(...)`.

**4. Chức năng tìm kiếm sản phẩm theo tên `/search?name=...` (Dòng 117 – 141):**
* **Dòng 118:** Lấy giá trị tham số `name` trên URL bằng `req.query.name` và dùng `.trim()` xóa khoảng trắng thừa hai đầu.
* **Dòng 120 – 128:** Xử lý trường hợp người dùng để trống từ khóa tìm kiếm -> trả về mã HTTP `400` và thông báo yêu cầu nhập tên sản phẩm.
* **Dòng 130 – 132:** Dùng `products.filter(...)` kết hợp `.toLowerCase().includes(...)` để tìm tất cả sản phẩm có tên chứa từ khóa (không phân biệt chữ hoa/thường).
* **Dòng 134 – 140:** Trả kết quả về giao diện. Nếu không có sản phẩm nào khớp (`results.length === 0`), hàm `renderProductList` tại **dòng 64 – 71** sẽ tự động hiển thị thông báo không tìm thấy sản phẩm.

**5. Chức năng lọc sản phẩm theo giá `/filter?maxPrice=...` (Dòng 144 – 168):**
* **Dòng 145 – 146:** Lấy giá trị `req.query.maxPrice` từ URL và ép kiểu sang số bằng `Number(rawMaxPrice)`.
* **Dòng 148 – 156:** Kiểm tra tính hợp lệ: nếu giá trị rỗng, không phải số (`isNaN(maxPrice)`), hoặc nhỏ hơn `0` -> trả về mã `400` kèm thông báo lỗi.
* **Dòng 158:** Dùng `products.filter(p => p.price <= maxPrice)` để lọc các sản phẩm có giá nhỏ hơn hoặc bằng mức giá tối đa người dùng nhập.
* **Dòng 160 – 167:** Trả danh sách đã lọc về trình duyệt (nếu không có sản phẩm nào thỏa mãn giá `<= maxPrice`, **dòng 64 – 71** sẽ hiển thị thông báo không tìm thấy sản phẩm).

**6. Chức năng xem chi tiết sản phẩm `/products/:id` và xử lý không tìm thấy (Dòng 171 – 213):**
* **Dòng 172:** Lấy mã sản phẩm động trên URL thông qua `req.params.id`.
* **Dòng 173:** Dùng `products.find(...)` so sánh `p.id.toLowerCase() === id.toLowerCase()` để tìm sản phẩm khớp mã (không phân biệt hoa/thường).
* **Dòng 175 – 185:** **Xử lý trường hợp không tìm thấy sản phẩm:** Nếu `product` là `undefined`, server trả về trạng thái `res.status(404)` kèm thông báo `"Lỗi 404: Không tìm thấy sản phẩm có mã ..."` và nút quay lại `/products`.
* **Dòng 187 – 212:** Nếu tìm thấy sản phẩm, tạo thẻ `<div class="detail-card">` hiển thị đầy đủ mã, tên, giá đã định dạng và danh mục sản phẩm rồi gửi về trình duyệt.

---

## 3. Phần 1: Thực hiện và chạy trên máy cá nhân (Localhost)

### 3.1. Các lệnh thực hiện trong Terminal (PowerShell)
```powershell
# 1. Tạo cấu trúc thư mục và các file của BT02
New-Item -ItemType Directory -Force -Path "BT02\data", "BT02\public\css", "BT02\routes"
New-Item -ItemType File -Force -Path "BT02\data\products.js", "BT02\public\css\style.css", "BT02\routes\index.js", "BT02\.gitignore", "BT02\app.js", "BT02\README.md"

# 2. Di chuyển vào thư mục BT02 và khởi tạo dự án
cd BT02
npm init -y
npm pkg set scripts.start="node app.js"

# 3. Cài đặt thư viện Express Framework
npm install express

# 4. Khởi chạy server trên máy cá nhân
npm start
```

### 3.2. Ảnh chạy các bước và kết quả cuối cùng trên Localhost
- **Bước 1: Chạy lệnh cài đặt và khởi động server (`npm start`):**
  *(Chèn ảnh chụp Terminal đang chạy `npm start`)*

- **Bước 2: Hiển thị danh sách sản phẩm tại `/products`:**
  *(Chèn ảnh chụp trình duyệt tại `http://localhost:3000/products`)*

- **Bước 3: Xem chi tiết sản phẩm tại `/products/:id`:**
  *(Chèn ảnh chụp trình duyệt tại `http://localhost:3000/products/SP01`)*

- **Bước 4: Tìm kiếm theo tên tại `/search?name=...`:**
  *(Chèn ảnh chụp trình duyệt tại `http://localhost:3000/search?name=laptop`)*

- **Bước 5: Lọc sản phẩm theo giá tại `/filter?maxPrice=...`:**
  *(Chèn ảnh chụp trình duyệt tại `http://localhost:3000/filter?maxPrice=3000000`)*

- **Bước 6: Xử lý trường hợp không tìm thấy sản phẩm:**
  *(Chèn ảnh chụp trình duyệt tại `http://localhost:3000/products/SP99` hoặc tìm từ khóa không có)*

---

## 4. Phần 2: Triển khai trên Free Host (Render.com)

### 4.1. Các bước triển khai lên Render.com
1. Đẩy toàn bộ mã nguồn của thư mục `Bt02` lên GitHub theo đúng cấu trúc `NodeJS/Bai04/Bt02` (không đẩy `node_modules` nhờ `.gitignore`).
2. Truy cập [https://render.com](https://render.com) và đăng nhập bằng tài khoản **GitHub**.
3. Nhấn **New +** -> chọn **Web Service**.
4. Chọn repository **`NodeJS`** từ tài khoản GitHub.
5. Cấu hình các thông số triển khai:
   - **Name:** `bt02-tra-cuu-san-pham`
   - **Root Directory:** `Bai04/Bt02` *(trỏ đúng vào thư mục bài tập)*
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`
6. Nhấn **Create Web Service** và chờ hệ thống build tự động cho đến khi trạng thái chuyển sang **Live**.

### 4.2. Đường link ứng dụng đã triển khai thành công
- Link truy cập website: `https://<ten-app-cua-ban>.onrender.com/products`

---

## 5. Kết luận
Qua bài thực hành, em đã nắm vững cách xây dựng một ứng dụng web tra cứu sản phẩm hoàn chỉnh bằng **Node.js** và **Express Framework**: biết cách tổ chức dữ liệu sản phẩm, tách router và file CSS tĩnh (`public/css/style.css`), xử lý tham số động (`req.params.id`) và tham số truy vấn (`req.query.name`, `req.query.maxPrice`), bắt các trường hợp lỗi/không tìm thấy dữ liệu (`404`, `400`), cũng như quy trình đưa mã nguồn lên GitHub và triển khai lên nền tảng Free Host (Render).

---

**Sinh viên thực hiện: Nguyễn Thành Long**
