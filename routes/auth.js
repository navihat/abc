const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const pool = require('../config/db');

router.get('/login', (req, res) => res.render('login', { error: null }));

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const [rows] = await pool.execute('SELECT * FROM users WHERE username = ?', [username]);
  if (!rows.length || !await bcrypt.compare(password, rows[0].password)) {
    return res.render('login', { error: 'Tên đăng nhập hoặc mật khẩu không đúng' });
  }
  req.session.user = { id: rows[0].id, username: rows[0].username, role: rows[0].role };
  res.redirect(rows[0].role === 'admin' ? '/admin' : '/');
});

router.get('/register', (req, res) => res.render('register', { error: null }));

router.post('/register', async (req, res) => {
  const { username, email, password, confirm } = req.body;
  if (password !== confirm) return res.render('register', { error: 'Mật khẩu xác nhận không khớp' });
  const [exists] = await pool.execute('SELECT id FROM users WHERE username = ? OR email = ?', [username, email]);
  if (exists.length) return res.render('register', { error: 'Tên đăng nhập hoặc email đã tồn tại' });
  const hash = await bcrypt.hash(password, 10);
  await pool.execute("INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, 'user')", [username, email, hash]);
  res.redirect('/auth/login');
});

router.get('/logout', (req, res) => { req.session.destroy(); res.redirect('/'); });

module.exports = router;
