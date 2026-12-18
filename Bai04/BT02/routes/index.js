const express = require('express');
const router = express.Router();
const products = require('../data/products');

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(price);
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderPage(title, content, searchValue = '', maxPriceValue = '') {
  return `
  <!DOCTYPE html>
  <html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <link rel="stylesheet" href="/css/style.css" />
  </head>
  <body>
    <header>
      <div class="header-inner">
        <h1><a href="/products">Website Tra Cứu Sản Phẩm</a></h1>
        <a href="/products" class="btn btn-light">Danh sách sản phẩm</a>
      </div>
    </header>

    <main class="container">
      <div class="toolbar">
        <form action="/search" method="GET">
          <input type="text" name="name" placeholder="Nhập tên sản phẩm cần tìm..." value="${escapeHtml(searchValue)}" />
          <button type="submit" class="btn">Tìm kiếm</button>
        </form>

        <form action="/filter" method="GET">
          <input type="number" name="maxPrice" placeholder="Lọc giá tối đa (VNĐ)..." value="${escapeHtml(maxPriceValue)}" min="0" />
          <button type="submit" class="btn">Lọc theo giá</button>
        </form>
      </div>

      ${content}
    </main>

    <footer>
      Bài 02: Xây dựng website tra cứu sản phẩm - Sinh viên thực hiện: Nguyễn Thành Long
    </footer>
  </body>
  </html>
  `;
}

function renderProductList(list, heading) {
  if (list.length === 0) {
    return `
      <div class="alert-error">
        <strong>Không tìm thấy!</strong> Không có sản phẩm nào phù hợp với yêu cầu của bạn.
      </div>
      <a href="/products" class="btn">Quay lại tất cả sản phẩm</a>
    `;
  }

  const rows = list.map(p => `
    <tr>
      <td><strong>${escapeHtml(p.id)}</strong></td>
      <td>${escapeHtml(p.name)}</td>
      <td class="price">${formatPrice(p.price)}</td>
      <td><span class="badge">${escapeHtml(p.category)}</span></td>
      <td><a href="/products/${encodeURIComponent(p.id)}" class="btn btn-sm">Xem chi tiết</a></td>
    </tr>
  `).join('');

  return `
    <h2 class="page-title">${heading} (${list.length} sản phẩm)</h2>
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Mã SP</th>
            <th>Tên sản phẩm</th>
            <th>Giá bán</th>
            <th>Danh mục</th>
            <th>Chi tiết</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
    </div>
  `;
}

// Trang chủ -> chuyển hướng sang /products
router.get('/', (req, res) => {
  res.redirect('/products');
});

// 1. Hiển thị danh sách sản phẩm tại /products
router.get('/products', (req, res) => {
  res.send(
    renderPage('Danh sách sản phẩm', renderProductList(products, 'Tất cả sản phẩm'))
  );
});

// 2. Tìm kiếm theo tên tại /search?name=...
router.get('/search', (req, res) => {
  const keyword = (req.query.name || '').trim();

  if (!keyword) {
    return res.status(400).send(
      renderPage(
        'Tìm kiếm sản phẩm',
        `<div class="alert-error">Vui lòng nhập tên sản phẩm để tìm kiếm.</div>
         <a href="/products" class="btn">Quay lại danh sách</a>`
      )
    );
  }

  const results = products.filter(p =>
    p.name.toLowerCase().includes(keyword.toLowerCase())
  );

  res.send(
    renderPage(
      `Tìm kiếm: ${keyword}`,
      renderProductList(results, `Kết quả tìm kiếm cho "${escapeHtml(keyword)}"`),
      keyword
    )
  );
});

// 3. Lọc sản phẩm theo giá tại /filter?maxPrice=...
router.get('/filter', (req, res) => {
  const rawMaxPrice = req.query.maxPrice;
  const maxPrice = Number(rawMaxPrice);

  if (!rawMaxPrice || isNaN(maxPrice) || maxPrice < 0) {
    return res.status(400).send(
      renderPage(
        'Lọc sản phẩm theo giá',
        `<div class="alert-error">Vui lòng nhập mức giá tối đa hợp lệ (số dương).</div>
         <a href="/products" class="btn">Quay lại danh sách</a>`
      )
    );
  }

  const results = products.filter(p => p.price <= maxPrice);

  res.send(
    renderPage(
      `Lọc giá <= ${formatPrice(maxPrice)}`,
      renderProductList(results, `Sản phẩm có giá từ ${formatPrice(maxPrice)} trở xuống`),
      '',
      rawMaxPrice
    )
  );
});

// 4. Xem chi tiết sản phẩm tại /products/:id
router.get('/products/:id', (req, res) => {
  const id = req.params.id;
  const product = products.find(p => p.id.toLowerCase() === id.toLowerCase());

  if (!product) {
    return res.status(404).send(
      renderPage(
        'Không tìm thấy sản phẩm',
        `<div class="alert-error">
           <strong>Lỗi 404:</strong> Không tìm thấy sản phẩm có mã "<strong>${escapeHtml(id)}</strong>".
         </div>
         <a href="/products" class="btn">Quay lại danh sách sản phẩm</a>`
      )
    );
  }

  const detailHtml = `
    <div class="detail-card">
      <h2>Chi tiết sản phẩm</h2>
      <div class="detail-row">
        <strong>Mã sản phẩm:</strong>
        <span>${escapeHtml(product.id)}</span>
      </div>
      <div class="detail-row">
        <strong>Tên sản phẩm:</strong>
        <span>${escapeHtml(product.name)}</span>
      </div>
      <div class="detail-row">
        <strong>Giá bán:</strong>
        <span class="price">${formatPrice(product.price)}</span>
      </div>
      <div class="detail-row">
        <strong>Danh mục:</strong>
        <span class="badge">${escapeHtml(product.category)}</span>
      </div>
      <div class="detail-actions">
        <a href="/products" class="btn">Quay lại danh sách</a>
      </div>
    </div>
  `;

  res.send(renderPage(product.name, detailHtml));
});

module.exports = router;
