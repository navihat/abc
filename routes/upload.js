const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const pool = require('../config/db');
const { isAuthenticated } = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: 'public/uploads/',
  filename: (req, file, cb) => {
    const safe = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, safe + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = ['.pdf', '.doc', '.docx', '.ppt', '.pptx'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) return cb(null, true);
    cb(new Error('Chỉ cho phép file PDF, DOC, DOCX, PPT, PPTX'));
  },
  limits: { fileSize: 20 * 1024 * 1024 }
});

router.get('/', isAuthenticated, (req, res) => res.render('upload', { error: null, success: null }));

router.post('/', isAuthenticated, (req, res) => {
  upload.single('file')(req, res, async (err) => {
    if (err) return res.render('upload', { error: err.message, success: null });
    if (!req.file) return res.render('upload', { error: 'Vui lòng chọn file tài liệu', success: null });
    const { title, description, subject } = req.body;
    if (!title || !subject) return res.render('upload', { error: 'Vui lòng nhập tiêu đề và môn học', success: null });
    await pool.execute(
      'INSERT INTO documents (title, description, subject, file_path, uploaded_by) VALUES (?, ?, ?, ?, ?)',
      [title, description || '', subject, req.file.filename, req.session.user.id]
    );
    res.render('upload', { error: null, success: 'Tải lên tài liệu thành công!' });
  });
});

module.exports = router;
