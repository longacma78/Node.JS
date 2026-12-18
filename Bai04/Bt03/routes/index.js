const express = require('express');
const router = express.Router();
const { ADMIN_KEY, monitorData, adminAuth } = require('../middleware/monitor');

// Hàm tạo khung HTML dùng chung
function renderLayout(title, activePath, content) {
  return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title}</title>
      <link rel="stylesheet" href="/css/style.css">
    </head>
    <body>
      <header class="navbar">
        <div class="container nav-inner">
          <a href="/" class="brand">AccessMonitor</a>
          <nav class="nav-links">
            <a href="/" class="${activePath === '/' ? 'active' : ''}">Trang chủ</a>
            <a href="/news" class="${activePath === '/news' ? 'active' : ''}">Tin tức</a>
            <a href="/stats" class="${activePath === '/stats' ? 'active' : ''}">Thống kê</a>
            <a href="/admin" class="${activePath === '/admin' ? 'active' : ''}">Quản trị</a>
          </nav>
        </div>
      </header>

      <main class="container">
        ${content}
      </main>

      <footer class="footer">
        <div class="container">
          Bài 03 - Hệ thống giám sát truy cập (Express Framework)
        </div>
      </footer>
    </body>
    </html>
  `;
}

// 1. Trang chủ (/) - HTTP 200
router.get('/', (req, res) => {
  const html = renderLayout('Trang chủ - Giám sát truy cập', '/', `
    <section class="card">
      <span class="badge badge-200">HTTP 200 OK</span>
      <h1>Hệ thống Giám sát Truy cập</h1>
      <p>Ứng dụng Express.js minh họa Middleware ghi nhật ký, đếm yêu cầu, kiểm soát quyền truy cập và theo dõi Server Logs.</p>

      <div class="grid">
        <div class="mini-card">
          <h3>Trang Tin tức (/news)</h3>
          <p>Trang nội dung công khai trả về mã trạng thái 200 OK.</p>
          <a href="/news" class="btn">Truy cập /news</a>
        </div>
        <div class="mini-card">
          <h3>Trang Thống kê (/stats)</h3>
          <p>Xem tổng số request và lịch sử truy cập gần nhất.</p>
          <a href="/stats" class="btn">Truy cập /stats</a>
        </div>
        <div class="mini-card">
          <h3>Quản trị (/admin)</h3>
          <p>Thử truy cập không có mã (403) hoặc kèm mã hợp lệ (200).</p>
          <div class="btn-group">
            <a href="/admin" class="btn btn-warn">Test 403</a>
            <a href="/admin?key=${ADMIN_KEY}" class="btn btn-success">Test 200</a>
          </div>
        </div>
        <div class="mini-card">
          <h3>Trang không tồn tại</h3>
          <p>Kiểm tra xử lý đường dẫn sai trả về mã lỗi 404 Not Found.</p>
          <a href="/duong-dan-sai" class="btn btn-danger">Test 404</a>
        </div>
      </div>
    </section>
  `);
  res.status(200).send(html);
});

// 2. Trang tin tức (/news) - HTTP 200
router.get('/news', (req, res) => {
  const newsList = [
    {
      title: 'Triển khai Middleware ghi log trong Express',
      date: 'Hôm nay',
      summary: 'Ghi nhận thời gian, phương thức HTTP và đường dẫn giúp quản trị viên dễ dàng kiểm soát lưu lượng hệ thống.'
    },
    {
      title: 'Bảo vệ route quản trị bằng Access Key',
      date: 'Hôm nay',
      summary: 'Các yêu cầu không hợp lệ sẽ bị chặn và trả về mã HTTP 403 Forbidden ngay tại tầng Middleware.'
    },
    {
      title: 'Theo dõi Server Logs trên Cloud Hosting',
      date: 'Hôm nay',
      summary: 'Mọi log in qua console.log đều hiển thị trực tiếp theo thời gian thực trên bảng điều khiển của Render.'
    }
  ];

  const newsHtml = newsList.map(item => `
    <article class="news-item">
      <h3>${item.title}</h3>
      <small>Đăng ngày: ${item.date}</small>
      <p>${item.summary}</p>
    </article>
  `).join('');

  const html = renderLayout('Tin tức - Giám sát truy cập', '/news', `
    <section class="card">
      <span class="badge badge-200">HTTP 200 OK</span>
      <h1>Tin tức hệ thống</h1>
      <div class="news-list">${newsHtml}</div>
    </section>
  `);
  res.status(200).send(html);
});

// 3. Trang thống kê (/stats) - HTTP 200
router.get('/stats', (req, res) => {
  const routeRows = Object.entries(monitorData.routeCounts)
    .map(([path, count]) => `<tr><td><code>${path}</code></td><td><strong>${count}</strong></td></tr>`)
    .join('');

  const logRows = monitorData.logs.slice(0, 15).map(log => `
    <tr>
      <td>${log.time}</td>
      <td><span class="method">${log.method}</span></td>
      <td><code>${log.url}</code></td>
      <td><span class="badge badge-${log.status}">${log.status}</span></td>
    </tr>
  `).join('');

  const html = renderLayout('Thống kê - Giám sát truy cập', '/stats', `
    <section class="card">
      <span class="badge badge-200">HTTP 200 OK</span>
      <h1>Thống kê lưu lượng truy cập</h1>

      <div class="stats-grid">
        <div class="stat-box">
          <div class="stat-num">${monitorData.totalRequests}</div>
          <div class="stat-label">Tổng số yêu cầu</div>
        </div>
        <div class="stat-box">
          <div class="stat-num text-200">${monitorData.statusCounts[200] || 0}</div>
          <div class="stat-label">Phản hồi 200 OK</div>
        </div>
        <div class="stat-box">
          <div class="stat-num text-403">${monitorData.statusCounts[403] || 0}</div>
          <div class="stat-label">Từ chối 403</div>
        </div>
        <div class="stat-box">
          <div class="stat-num text-404">${monitorData.statusCounts[404] || 0}</div>
          <div class="stat-label">Không tìm thấy 404</div>
        </div>
      </div>

      <h2>Số lượt theo đường dẫn</h2>
      <table>
        <thead>
          <tr><th>Đường dẫn</th><th>Số yêu cầu</th></tr>
        </thead>
        <tbody>
          ${routeRows || '<tr><td colspan="2">Chưa có dữ liệu</td></tr>'}
        </tbody>
      </table>

      <h2>Nhật ký truy cập gần đây</h2>
      <table>
        <thead>
          <tr><th>Thời gian</th><th>Phương thức</th><th>Đường dẫn</th><th>Trạng thái</th></tr>
        </thead>
        <tbody>
          ${logRows || '<tr><td colspan="4">Chưa có nhật ký</td></tr>'}
        </tbody>
      </table>
    </section>
  `);
  res.status(200).send(html);
});

// 4. Trang quản trị (/admin) - Bảo vệ bởi adminAuth middleware
router.get('/admin', adminAuth, (req, res) => {
  const logRows = monitorData.logs.slice(0, 20).map(log => `
    <tr>
      <td>${log.time}</td>
      <td><span class="method">${log.method}</span></td>
      <td><code>${log.url}</code></td>
      <td><span class="badge badge-${log.status}">${log.status}</span></td>
    </tr>
  `).join('');

  const html = renderLayout('Quản trị - Giám sát truy cập', '/admin', `
    <section class="card">
      <span class="badge badge-200">HTTP 200 OK - Đã xác thực</span>
      <h1>Trang Quản trị Hệ thống</h1>
      <p>Chào mừng Quản trị viên! Bạn đã xác thực thành công bằng mã truy cập <code>${ADMIN_KEY}</code>.</p>
      <p>Tổng yêu cầu hiện tại máy chủ đã nhận: <strong>${monitorData.totalRequests}</strong></p>

      <h2>Toàn bộ nhật ký giám sát gần nhất</h2>
      <table>
        <thead>
          <tr><th>Thời gian</th><th>Phương thức</th><th>Đường dẫn</th><th>Trạng thái</th></tr>
        </thead>
        <tbody>
          ${logRows || '<tr><td colspan="4">Chưa có nhật ký</td></tr>'}
        </tbody>
      </table>
    </section>
  `);
  res.status(200).send(html);
});

module.exports = router;
