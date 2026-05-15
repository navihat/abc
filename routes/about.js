const express = require('express');
const router = express.Router();
const pool = require('../config/db');

router.get('/', (req, res) => res.render('about', { success: null, error: null }));

router.post('/contact', async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.render('about', { error: 'Vui lòng điền đầy đủ thông tin', success: null });
  }
  await pool.execute('INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)', [name, email, message]);
  res.render('about', { success: 'Cảm ơn bạn đã gửi ý kiến! Chúng tôi sẽ phản hồi sớm nhất.', error: null });
});

module.exports = router;
