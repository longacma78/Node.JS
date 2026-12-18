# Bài 05: Xây dựng website quản lý thư viện (ExpressJS - MVC - Pug)

- **Sinh viên thực hiện:** Nguyễn Thành Long
- **Mô hình tổ chức mã nguồn:** MVC (Models - Views - Controllers - Routes) + Middlewares

---

## Phần 1: Các lệnh thực hiện, Phân tích chi tiết code & Kết quả trên Localhost

### 1.1. Các lệnh khởi tạo và chạy ứng dụng trên Localhost

```powershell
# 1. Tạo cấu trúc thư mục MVC cho Bt05
New-Item -ItemType Directory -Force -Path "Bt05\models", "Bt05\views", "Bt05\controllers", "Bt05\routes", "Bt05\middlewares", "Bt05\public\css"
cd "Bt05"

# 2. Tạo các file mã nguồn
New-Item -ItemType File -Force -Path "app.js", ".gitignore", "Readme.md", "models\bookModel.js", "controllers\bookController.js", "routes\bookRoutes.js", "middlewares\logger.js", "middlewares\validateBook.js", "middlewares\errorHandler.js", "views\layout.pug", "views\index.pug", "views\detail.pug", "views\form.pug", "views\error.pug", "public\css\style.css"

# 3. Cài đặt thư viện
npm init -y
npm install express pug
npm install --save-dev nodemon

# 4. Khởi chạy server
npm run dev
```

Truy cập trình duyệt tại: `http://localhost:3000`

---

### 1.2. Phân tích code: Đoạn code nào xử lý chức năng nào?

#### 1. Khởi tạo ứng dụng và luồng xử lý chính (`app.js`)

**Đoạn code cấu hình Pug, đọc dữ liệu POST và đăng ký Middleware:**
```javascript
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(logger);
app.get('/', (req, res) => res.redirect('/books'));
app.use('/books', bookRoutes);
app.use(notFoundHandler);
app.use(errorHandler);
```
- **Chức năng xử lý:**
  - Thiết lập Template Engine là **Pug** và mở thư mục `public` để tải file `style.css`.
  - `express.urlencoded({ extended: true })` đọc dữ liệu gửi từ các form Thêm/Sửa sách vào `req.body`.
  - Gắn middleware `logger` ở đầu để mọi request đi qua đều được ghi nhật ký.
  - Chuyển hướng `/` sang `/books` và đưa toàn bộ request quản lý sách vào `bookRoutes`.
  - Cuối cùng đặt `notFoundHandler` (404) và `errorHandler` để bắt mọi lỗi phát sinh.

---

#### 2. Tầng Model — Quản lý dữ liệu 10 quyển sách & các thao tác CRUD (`models/bookModel.js`)

**Đoạn code khởi tạo dữ liệu mẫu 10 quyển sách:**
```javascript
let books = [
  { id: 'S001', title: 'Lập trình Node.js và Express', author: 'Nguyễn Văn An', category: 'Công nghệ thông tin', year: 2023, quantity: 12 },
  // ... (tổng cộng 10 quyển sách từ S001 đến S010)
];
```
- **Chức năng xử lý:** Lưu trữ danh sách ít nhất 10 quyển sách với đầy đủ 6 thuộc tính: `id` (mã), `title` (tên), `author` (tác giả), `category` (thể loại), `year` (năm xuất bản), `quantity` (số lượng).

**Đoạn code tìm kiếm sách (`searchBooks`):**
```javascript
const searchBooks = (keyword = '', category = '') => {
  const kw = keyword.trim().toLowerCase();
  const cat = category.trim().toLowerCase();

  return books.filter((book) => {
    const matchKeyword =
      !kw ||
      book.id.toLowerCase().includes(kw) ||
      book.title.toLowerCase().includes(kw) ||
      book.author.toLowerCase().includes(kw);
    const matchCategory = !cat || book.category.toLowerCase() === cat;
    return matchKeyword && matchCategory;
  });
};
```
- **Chức năng xử lý:** Lọc sách không phân biệt hoa thường theo từ khóa (khớp mã sách, tên sách hoặc tác giả) kết hợp lọc theo thể loại.

**Đoạn code Thêm, Sửa, Xóa dữ liệu:**
```javascript
const createBook = (newBook) => { books.push(newBook); return newBook; };
const updateBook = (id, updatedData) => { /* tìm index theo id và cập nhật các trường */ };
const deleteBook = (id) => { /* tìm index theo id và books.splice(index, 1) */ };
```
- **Chức năng xử lý:** Thực hiện các thao tác thêm phần tử mới vào mảng, ghi đè thông tin quyển sách tại vị trí tìm thấy và xóa phần tử khỏi danh sách.

---

#### 3. Tầng Middleware — Ghi nhật ký, Kiểm tra hợp lệ & Xử lý lỗi (`middlewares/`)

**Đoạn code Middleware ghi nhật ký (`middlewares/logger.js`):**
```javascript
const logger = (req, res, next) => {
  const startTime = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    const timestamp = new Date().toLocaleString('vi-VN');
    console.log(`[${timestamp}] ${req.method} ${req.originalUrl} - Status: ${res.statusCode} (${duration}ms)`);
  });
  next();
};
```
- **Chức năng xử lý:** Lắng nghe sự kiện `finish` khi server trả kết quả xong để ghi ra Terminal thời gian thực hiện, phương thức (`GET`/`POST`), đường dẫn, mã HTTP (`200`, `302`, `400`, `404`) và thời gian xử lý tính bằng ms.

**Đoạn code kiểm tra tính hợp lệ dữ liệu (`middlewares/validateBook.js`):**
```javascript
if (!isEdit) {
  if (!id || id.trim() === '') {
    errors.push('Mã sách không được để trống.');
  } else if (bookModel.getBookById(id.trim())) {
    errors.push(`Mã sách "${id.trim()}" đã tồn tại trong hệ thống.`);
  }
}
// Kiểm tra title, author, category không rỗng
// Kiểm tra year là số nguyên từ 1000 đến năm hiện tại
// Kiểm tra quantity là số nguyên >= 0
```
- **Chức năng xử lý:** Chạy trước controller khi Thêm hoặc Sửa sách. Kiểm tra mã sách không trùng khi thêm mới, các trường chữ không rỗng, năm xuất bản và số lượng đúng định dạng số nguyên hợp lệ. Nếu sai, gán `err.status = 400` kèm `err.viewData` rồi gọi `next(err)`.

**Đoạn code xử lý lỗi tập trung (`middlewares/errorHandler.js`):**
```javascript
if (statusCode === 400 && err.viewData) {
  return res.status(400).render('form', {
    title: err.viewData.isEdit ? 'Chỉnh sửa sách' : 'Thêm sách mới',
    isEdit: err.viewData.isEdit,
    book: err.viewData.book,
    errorMessage: message,
  });
}
return res.status(statusCode).render('error', { title: `Lỗi ${statusCode}`, statusCode, message });
```
- **Chức năng xử lý:** Phân loại lỗi: nếu là lỗi nhập liệu `400`, render lại đúng biểu mẫu Thêm/Sửa sách kèm thông báo lỗi và giữ nguyên dữ liệu đã nhập; nếu là lỗi `404` hoặc `500`, hiển thị trang `error.pug`.

---

#### 4. Tầng Routes & Controller — Điều phối chức năng (`routes/bookRoutes.js`, `controllers/bookController.js`)

**Đoạn code định tuyến (`routes/bookRoutes.js`):**
```javascript
router.get('/', bookController.listBooks);
router.get('/add', bookController.showAddForm);
router.post('/add', validateBook, bookController.createBook);
router.get('/:id/edit', bookController.showEditForm);
router.post('/:id/edit', validateBook, bookController.updateBook);
router.post('/:id/delete', bookController.deleteBook);
router.get('/:id', bookController.showDetail);
```
- **Chức năng xử lý:** Ánh xạ từng URL và phương thức HTTP tới đúng hàm xử lý trong `bookController`. Riêng 2 route `POST /add` và `POST /:id/edit` được gắn middleware `validateBook` ở giữa để kiểm tra dữ liệu trước khi lưu. Route `/add` được đặt trước `/:id` để tránh Express hiểu nhầm chữ `"add"` là mã sách.

**Đoạn code Controller (`controllers/bookController.js`):**
- `listBooks`: Lấy `keyword`, `category` từ `req.query`, gọi `bookModel.searchBooks(...)` hoặc `getAllBooks()` rồi render `index.pug`.
- `showDetail`: Gọi `bookModel.getBookById(req.params.id)`; nếu không có sách thì tạo lỗi `404` đẩy sang `errorHandler`, nếu có thì render `detail.pug`.
- `showAddForm` / `createBook`: Hiển thị `form.pug` và nhận `req.validatedBook` lưu vào Model rồi redirect về `/books`.
- `showEditForm` / `updateBook`: Lấy thông tin sách cũ lên form và cập nhật lại thông tin mới sau khi qua `validateBook`.
- `deleteBook`: Gọi `bookModel.deleteBook(req.params.id)` rồi redirect về `/books`.

---

#### 5. Tầng Views — Giao diện Pug (`views/`)
- `layout.pug`: Khung thanh điều hướng chung (`Danh sách sách`, `+ Thêm sách mới`) và footer.
- `index.pug`: Thanh tìm kiếm `GET /books`, thống kê số đầu sách/tổng số lượng, và bảng hiển thị danh sách kèm các nút `Chi tiết`, `Sửa`, `Xóa` (có hộp thoại xác nhận `confirm`).
- `detail.pug`: Trang hiển thị đầy đủ thông tin chi tiết của một quyển sách.
- `form.pug`: Biểu mẫu dùng chung cho cả Thêm mới (`isEdit = false`) và Chỉnh sửa (`isEdit = true`, khóa ô Mã sách `readonly`).
- `error.pug`: Trang hiển thị thông báo lỗi 404 / 500.

---

### 1.3. Ảnh chạy các bước & kết quả trên Localhost

1. **Terminal chạy `npm run dev` và nhật ký Logger Middleware:**
   ![Terminal logger localhost](link-anh-terminal.png)
2. **Giao diện danh sách 10 quyển sách & tìm kiếm:**
   ![Danh sách và tìm kiếm](link-anh-danh-sach.png)
3. **Kiểm tra chức năng Xem chi tiết / Thêm / Sửa / Xóa & Validate lỗi:**
   ![Chức năng CRUD và Validate](link-anh-crud.png)

---

## Phần 2: Triển khai trên Free Host, Kiểm thử bạn học & Đường link ứng dụng

### 2.1. Đẩy mã nguồn lên GitHub theo cấu trúc `NodeJS/Bai04/Bt05`
```powershell
git add .
git commit -m "Hoan thanh Bai 05 - Website quan ly thu vien MVC"
git push origin main
```

### 2.2. Các bước triển khai lên Free Host (Render.com)
1. Đăng nhập [https://render.com](https://render.com) bằng GitHub -> chọn **New +** -> **Web Service**.
2. Chọn repository **`NodeJS`**.
3. Cấu hình triển khai:
   - **Name:** `bt05-quan-ly-thu-vien`
   - **Root Directory:** `Bai04/Bt05`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`
4. Nhấn **Create Web Service** và đợi deploy thành công.

### 2.3. Ghi nhận phản hồi kiểm thử từ 3 bạn học & Cải tiến sản phẩm
*(Sau khi chia sẻ link Render cho 3 bạn học dùng thử, bạn điền tên thật và phản hồi thực tế vào bảng dưới đây)*:

| STT | Bạn học kiểm thử | Phản hồi / Góp ý | Cải tiến đã thực hiện |
| --- | --- | --- | --- |
| 1 | Bạn A *(ghi tên)* | Khi nhấn Xóa dễ bấm nhầm xóa luôn sách | Đã bổ sung hộp thoại xác nhận `confirm()` trước khi gửi POST xóa |
| 2 | Bạn B *(ghi tên)* | Nên cho lọc thêm theo thể loại ngoài ô tìm kiếm từ khóa | Đã thêm dropdown lọc theo thể loại và hiển thị tổng số lượng sách |
| 3 | Bạn C *(ghi tên)* | Khi sửa sách không nên cho sửa Mã sách tránh lỗi trùng mã | Đã khóa trường Mã sách (`readonly`) ở giao diện Chỉnh sửa |

### 2.4. Đường link ứng dụng đã triển khai thành công
- **Link ứng dụng Live:** `https://<ten-app-cua-ban>.onrender.com`
