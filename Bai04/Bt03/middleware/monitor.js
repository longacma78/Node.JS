// Mã truy cập giả lập cho trang quản trị
const ADMIN_KEY = process.env.ADMIN_KEY || 'admin123';

// Lưu trữ dữ liệu thống kê và nhật ký trong bộ nhớ
const monitorData = {
  totalRequests: 0,
  statusCounts: {
    200: 0,
    403: 0,
    404: 0
  },
  routeCounts: {},
  logs: []
};

// 1. Middleware ghi nhật ký (thời gian, phương thức HTTP, đường dẫn, mã trạng thái)
function accessLogger(req, res, next) {
  if (req.originalUrl === '/favicon.ico') {
    return next();
  }

  const time = new Date().toLocaleString('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour12: false
  });

  // Lắng nghe sự kiện 'finish' để ghi nhận chính xác mã HTTP trả về (200, 403, 404)
  res.on('finish', () => {
    const status = res.statusCode;

    if (monitorData.statusCounts[status] !== undefined) {
      monitorData.statusCounts[status] += 1;
    } else {
      monitorData.statusCounts[status] = 1;
    }

    const logItem = {
      time,
      method: req.method,
      url: req.originalUrl,
      status
    };

    monitorData.logs.unshift(logItem);
    if (monitorData.logs.length > 50) {
      monitorData.logs.pop();
    }

    // In ra console để quan sát trên Terminal (localhost) và Server Logs (hosting)
    console.log(`[${logItem.time}] ${logItem.method} ${logItem.url} -> HTTP ${logItem.status}`);
  });

  next();
}

// 2. Middleware đếm số lượng yêu cầu gửi đến máy chủ
function requestCounter(req, res, next) {
  if (req.originalUrl === '/favicon.ico') {
    return next();
  }

  monitorData.totalRequests += 1;
  const routePath = req.path || '/';
  monitorData.routeCounts[routePath] = (monitorData.routeCounts[routePath] || 0) + 1;

  next();
}

// 3. Middleware kiểm soát truy cập trang quản trị (/admin)
function adminAuth(req, res, next) {
  const accessKey = req.query.key || req.headers['x-access-key'];

  if (accessKey === ADMIN_KEY) {
    return next();
  }

  // Trả về HTTP 403 nếu thiếu hoặc sai mã truy cập
  return res.status(403).send(`
    <!DOCTYPE html>
    <html lang="vi">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>403 - Từ chối truy cập</title>
      <link rel="stylesheet" href="/css/style.css">
    </head>
    <body>
      <header class="navbar">
        <div class="container nav-inner">
          <a href="/" class="brand">AccessMonitor</a>
          <nav class="nav-links">
            <a href="/">Trang chủ</a>
            <a href="/news">Tin tức</a>
            <a href="/stats">Thống kê</a>
            <a href="/admin" class="active">Quản trị</a>
          </nav>
        </div>
      </header>

      <main class="container">
        <section class="card error-box border-403">
          <span class="badge badge-403">HTTP 403 Forbidden</span>
          <h1>Truy cập bị từ chối</h1>
          <p>Bạn cần mã truy cập hợp lệ để vào khu vực quản trị <code>/admin</code>.</p>
          <form action="/admin" method="GET" class="auth-form">
            <input type="text" name="key" placeholder="Nhập mã truy cập (mặc định: admin123)" required>
            <button type="submit" class="btn">Xác nhận</button>
          </form>
          <a href="/" class="link-back">← Quay lại Trang chủ</a>
        </section>
      </main>
    </body>
    </html>
  `);
}

module.exports = {
  ADMIN_KEY,
  monitorData,
  accessLogger,
  requestCounter,
  adminAuth
};
