
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

const indexRouter = require('./routes/index');
app.use('/', indexRouter);

// Xu ly loi 404
app.use((req, res) => {
    res.status(404).send(`
        <h1>404 - Khong tim thay trang</h1>
        <a href="/">Quay ve trang chu</a>
    `);
});

// Chay server
app.listen(PORT, () => {
    console.log('\n================================');
    console.log(' WEBSITE BT01 DA KHOI DONG');
    console.log('================================');
    console.log(`Trang chu:  http://localhost:${PORT}/`);
    console.log(`Gioi thieu: http://localhost:${PORT}/about`);
    console.log(`Ky nang:    http://localhost:${PORT}/skills`);
    console.log(`So thich:   http://localhost:${PORT}/hobbies`);
    console.log(`Lien he:    http://localhost:${PORT}/contact`);
    console.log(`Kiem tra 404: http://localhost:${PORT}/abc`);
    console.log('================================\n');
});
