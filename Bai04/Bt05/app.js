const express = require('express');
const path = require('path');
const bookRoutes = require('./routes/bookRoutes');
const logger = require('./middlewares/logger');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(logger);

app.get('/', (req, res) => {
  res.redirect('/books');
});

app.use('/books', bookRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server quản lý thư viện đang chạy tại: http://localhost:${PORT}`);
});
