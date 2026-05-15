const express = require('express');
const session = require('express-session');
const path = require('path');

// Khởi tạo SQLite database và seed dữ liệu mẫu
require('./config/init-db');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: 'hoctap_secret_key_2024',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 }
}));

app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

app.use('/', require('./routes/index'));
app.use('/documents', require('./routes/documents'));
app.use('/auth', require('./routes/auth'));
app.use('/upload', require('./routes/upload'));
app.use('/about', require('./routes/about'));
app.use('/api', require('./routes/api'));
app.use('/admin', require('./routes/admin'));

app.listen(3000, () => console.log('Server chạy tại http://localhost:3000'));
