
const express = require('express');
const router = express.Router();

// Ham tao giao dien chung
function renderPage(title, content, activePage) {
    const menu = [
        { name: 'Trang chủ', url: '/', id: 'home' },
        { name: 'Giới thiệu', url: '/about', id: 'about' },
        { name: 'Kỹ năng', url: '/skills', id: 'skills' },
        { name: 'Sở thích', url: '/hobbies', id: 'hobbies' },
        { name: 'Liên hệ', url: '/contact', id: 'contact' }
    ];

    const nav = menu.map(item => `
        <a href="${item.url}" class="${activePage === item.id ? 'active' : ''}">
            ${item.name}
        </a>
    `).join('');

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

        <header class="top-header">
            <h1>Bài 01. Xây dựng website giới thiệu cá nhân</h1>
            <span>Nguyễn Thành Long</span>
        </header>

        <nav class="menu">
            ${nav}
        </nav>

        <main class="container">
            ${content}
        </main>

        <footer>
            <p>© 2026 - Nguyễn Thành Long | Website cá nhân BT01</p>
        </footer>

    </body>
    </html>
    `;
}

// Ham xu ly HTML an toan
function escapeHTML(value = '') {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[char]);
}

// ===================================
// ROUTE 1: TRANG CHU
// ===================================
router.get('/', (req, res) => {
    res.send(renderPage(
        'Trang chủ - Nguyễn Thành Long',
        `
        <section class="home-hero">

            <div class="hero-content">
                <span class="hello">
                    XIN CHÀO! CHÀO MỪNG BẠN ĐẾN VỚI WEBSITE
                </span>

                <h1>
                    Tôi là <span>NGUYỄN THÀNH LONG</span>
                </h1>

                <h2>Sinh viên Công nghệ thông tin</h2>

                <p>
                    Tôi là Nguyễn Thành Long, hiện đang học tập
                    và tìm hiểu về lĩnh vực công nghệ thông tin.
                    Tôi yêu thích lập trình, thiết kế website
                    và khám phá những công nghệ mới.
                </p>

                <div class="hero-buttons">
                    <a href="/about" class="btn-primary">
                        Giới thiệu bản thân
                    </a>

                    <a href="/contact" class="btn-outline">
                        Liên hệ với tôi
                    </a>
                </div>
            </div>

            <div class="hero-image">
                <div class="avatar">
                    <span>NTL</span>
                </div>
                <div class="avatar-decoration"></div>
            </div>

        </section>

        <section class="welcome-section">

            <div class="section-heading">
                <span>ABOUT ME</span>
                <h2>Khám phá về Nguyễn Thành Long</h2>
                <p>Chào mừng bạn đến với không gian cá nhân của tôi.</p>
            </div>

            <div class="home-cards">

                <a href="/about" class="home-card">
                    <div class="card-icon">👨‍🎓</div>
                    <h3>Giới thiệu</h3>
                    <p>Thông tin cá nhân, quá trình học tập và mục tiêu.</p>
                    <span>Xem thêm →</span>
                </a>

                <a href="/skills" class="home-card">
                    <div class="card-icon">💻</div>
                    <h3>Kỹ năng</h3>
                    <p>Các kiến thức và kỹ năng lập trình của tôi.</p>
                    <span>Xem thêm →</span>
                </a>

                <a href="/hobbies" class="home-card">
                    <div class="card-icon">🎮</div>
                    <h3>Sở thích</h3>
                    <p>Những hoạt động tôi yêu thích trong cuộc sống.</p>
                    <span>Xem thêm →</span>
                </a>

                <a href="/contact" class="home-card">
                    <div class="card-icon">📩</div>
                    <h3>Liên hệ</h3>
                    <p>Kết nối và gửi lời nhắn đến tôi.</p>
                    <span>Xem thêm →</span>
                </a>

            </div>
        </section>
        `,
        'home'
    ));
});

// ===================================
// ROUTE 2: GIOI THIEU
// ===================================
router.get('/about', (req, res) => {
    res.send(renderPage(
        'Giới thiệu - Nguyễn Thành Long',
        `
        <section class="assignment">
            <h2>Giới thiệu bản thân</h2>

            <p><strong>Họ và tên:</strong> Nguyễn Thành Long</p>
            <p><strong>Nghề nghiệp:</strong> Sinh viên</p>
            <p><strong>Chuyên ngành:</strong> Công nghệ thông tin</p>

            <p>
                Xin chào! Tôi là Nguyễn Thành Long.
                Tôi đang học tập và tìm hiểu về lập trình web.
                Tôi yêu thích công nghệ, sáng tạo và khám phá
                những kiến thức mới.
            </p>

            <h3>Mục tiêu của tôi</h3>
            <p>
                Không ngừng học hỏi, nâng cao kiến thức lập trình
                và phát triển bản thân trong lĩnh vực công nghệ thông tin.
            </p>
        </section>
        `,
        'about'
    ));
});

// ===================================
// ROUTE 3: KY NANG
// ===================================
router.get('/skills', (req, res) => {
    res.send(renderPage(
        'Kỹ năng - Nguyễn Thành Long',
        `
        <section class="assignment">
            <h2>Kỹ năng của tôi</h2>

            <p>HTML</p>
            <div class="progress">
                <div style="width:85%"></div>
            </div>

            <p>CSS</p>
            <div class="progress">
                <div style="width:75%"></div>
            </div>

            <p>JavaScript</p>
            <div class="progress">
                <div style="width:65%"></div>
            </div>

            <p>Node.js và Express</p>
            <div class="progress">
                <div style="width:60%"></div>
            </div>
        </section>
        `,
        'skills'
    ));
});

// ===================================
// ROUTE 4: SO THICH
// ===================================
router.get('/hobbies', (req, res) => {
    res.send(renderPage(
        'Sở thích - Nguyễn Thành Long',
        `
        <section class="assignment">
            <h2>Sở thích của tôi</h2>

            <div class="hobby-list">
                <div class="hobby">📚 Đọc sách</div>
                <div class="hobby">💻 Lập trình</div>
                <div class="hobby">🎵 Nghe nhạc</div>
                <div class="hobby">⚽ Chơi thể thao</div>
                <div class="hobby">✈️ Du lịch</div>
                <div class="hobby">🎮 Chơi game</div>
            </div>
        </section>
        `,
        'hobbies'
    ));
});

// ===================================
// ROUTE 5: LIEN HE
// ===================================
router.get('/contact', (req, res) => {
    res.send(renderPage(
        'Liên hệ - Nguyễn Thành Long',
        `
        <section class="assignment">
            <h2>Liên hệ với tôi</h2>

            <p>Bạn có thể gửi lời nhắn cho tôi thông qua biểu mẫu dưới đây.</p>

            <form action="/contact" method="POST">

                <label>Họ và tên</label>
                <input type="text" name="name" placeholder="Nhập họ tên..." required>

                <label>Email</label>
                <input type="email" name="email" placeholder="Nhập email..." required>

                <label>Nội dung</label>
                <textarea name="message" placeholder="Nhập nội dung..." required></textarea>

                <button type="submit">Gửi liên hệ</button>

            </form>
        </section>
        `,
        'contact'
    ));
});

// Xu ly gui form lien he
router.post('/contact', (req, res) => {
    const { name, email, message } = req.body;

    res.send(renderPage(
        'Gửi liên hệ thành công',
        `
        <section class="assignment">
            <h2>Gửi liên hệ thành công!</h2>

            <p>Cảm ơn bạn đã liên hệ với tôi.</p>
            <p><strong>Họ tên:</strong> ${escapeHTML(name)}</p>
            <p><strong>Email:</strong> ${escapeHTML(email)}</p>
            <p><strong>Nội dung:</strong> ${escapeHTML(message)}</p>

            <a href="/" class="btn-primary">Quay về trang chủ</a>
        </section>
        `,
        'contact'
    ));
});

// ===================================
// XUAT ROUTER
// ===================================
module.exports = router;
