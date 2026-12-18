// Dữ liệu mẫu ban đầu gồm 10 quyển sách
let books = [
  { id: 'S001', title: 'Lập trình Node.js và Express', author: 'Nguyễn Văn An', category: 'Công nghệ thông tin', year: 2023, quantity: 12 },
  { id: 'S002', title: 'Cấu trúc dữ liệu và Giải thuật', author: 'Lê Minh Hoàng', category: 'Công nghệ thông tin', year: 2022, quantity: 8 },
  { id: 'S003', title: 'Clean Code - Mã sạch', author: 'Robert C. Martin', category: 'Kỹ thuật phần mềm', year: 2020, quantity: 5 },
  { id: 'S004', title: 'Dế Mèn Phiêu Lưu Ký', author: 'Tô Hoài', category: 'Văn học', year: 2019, quantity: 15 },
  { id: 'S005', title: 'Đắc Nhân Tâm', author: 'Dale Carnegie', category: 'Kỹ năng sống', year: 2021, quantity: 20 },
  { id: 'S006', title: 'Nhà Giả Kim', author: 'Paulo Coelho', category: 'Tiểu thuyết', year: 2020, quantity: 10 },
  { id: 'S007', title: 'Cơ sở dữ liệu SQL Server', author: 'Trần Quốc Bảo', category: 'Công nghệ thông tin', year: 2023, quantity: 7 },
  { id: 'S008', title: 'Tuổi Trẻ Đáng Giá Bao Nhiêu', author: 'Rosie Nguyễn', category: 'Kỹ năng sống', year: 2021, quantity: 14 },
  { id: 'S009', title: 'Thiết kế hệ thống phân tán', author: 'Martin Kleppmann', category: 'Kỹ thuật phần mềm', year: 2022, quantity: 4 },
  { id: 'S010', title: 'Số Đỏ', author: 'Vũ Trọng Phụng', category: 'Văn học', year: 2018, quantity: 9 },
];

// Lấy toàn bộ danh sách sách
const getAllBooks = () => {
  return books;
};

// Lấy danh sách các thể loại duy nhất (phục vụ lọc tìm kiếm)
const getCategories = () => {
  return [...new Set(books.map((b) => b.category))];
};

// Tìm kiếm sách theo từ khóa (mã, tên, tác giả) và thể loại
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

// Tìm một quyển sách theo mã
const getBookById = (id) => {
  return books.find((book) => book.id.toLowerCase() === String(id).trim().toLowerCase());
};

// Thêm sách mới
const createBook = (newBook) => {
  books.push(newBook);
  return newBook;
};

// Cập nhật thông tin sách theo mã
const updateBook = (id, updatedData) => {
  const index = books.findIndex((book) => book.id.toLowerCase() === String(id).trim().toLowerCase());
  if (index === -1) return null;

  books[index] = {
    ...books[index],
    title: updatedData.title,
    author: updatedData.author,
    category: updatedData.category,
    year: updatedData.year,
    quantity: updatedData.quantity,
  };
  return books[index];
};

// Xóa sách theo mã
const deleteBook = (id) => {
  const index = books.findIndex((book) => book.id.toLowerCase() === String(id).trim().toLowerCase());
  if (index === -1) return false;

  books.splice(index, 1);
  return true;
};

module.exports = {
  getAllBooks,
  getCategories,
  searchBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
};
