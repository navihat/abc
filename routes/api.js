const express = require('express');
const router = express.Router();
const pool = require('../config/db');

router.post('/comments', async (req, res) => {
  try {
    const { document_id, name, email, content, rating } = req.body;
    if (!document_id || !name || !email || !content || !rating) {
      return res.json({ success: false, message: 'Vui lòng điền đầy đủ thông tin' });
    }
    const r = parseInt(rating);
    if (r < 1 || r > 5) return res.json({ success: false, message: 'Đánh giá không hợp lệ' });
    const [result] = await pool.execute(
      'INSERT INTO comments (document_id, name, email, content, rating) VALUES (?, ?, ?, ?, ?)',
      [document_id, name, email, content, r]
    );
    const now = new Date();
    res.json({
      success: true,
      comment: {
        id: result.insertId,
        name,
        email,
        content,
        rating: r,
        created_at: now.toLocaleString('vi-VN')
      }
    });
  } catch (e) {
    res.json({ success: false, message: 'Lỗi server' });
  }
});

module.exports = router;
