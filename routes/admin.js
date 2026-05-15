const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { isAdmin } = require('../middleware/auth');

router.use(isAdmin);

router.get('/', async (req, res) => {
  const [[{ totalViews }]] = await pool.execute('SELECT COALESCE(SUM(view_count), 0) as totalViews FROM documents');
  const [[{ totalDocs }]] = await pool.execute('SELECT COUNT(*) as totalDocs FROM documents');
  const [[{ totalUsers }]] = await pool.execute("SELECT COUNT(*) as totalUsers FROM users WHERE role = 'user'");
  const [[{ totalComments }]] = await pool.execute('SELECT COUNT(*) as totalComments FROM comments');
  const [recentDocs] = await pool.execute('SELECT * FROM documents ORDER BY created_at DESC LIMIT 5');
  res.render('admin/index', { totalViews, totalDocs, totalUsers, totalComments, recentDocs });
});

router.get('/documents', async (req, res) => {
  const [docs] = await pool.execute(
    'SELECT d.*, u.username FROM documents d LEFT JOIN users u ON d.uploaded_by = u.id ORDER BY d.created_at DESC'
  );
  res.render('admin/documents', { docs });
});

router.get('/documents/edit/:id', async (req, res) => {
  const [rows] = await pool.execute('SELECT * FROM documents WHERE id = ?', [req.params.id]);
  if (!rows.length) return res.redirect('/admin/documents');
  res.render('admin/edit-document', { doc: rows[0], error: null, success: null });
});

router.post('/documents/edit/:id', async (req, res) => {
  const { title, description, subject } = req.body;
  await pool.execute('UPDATE documents SET title=?, description=?, subject=? WHERE id=?', [title, description, subject, req.params.id]);
  res.redirect('/admin/documents');
});

router.post('/documents/delete/:id', async (req, res) => {
  await pool.execute('DELETE FROM documents WHERE id = ?', [req.params.id]);
  res.redirect('/admin/documents');
});

router.get('/comments', async (req, res) => {
  const [comments] = await pool.execute(
    'SELECT c.*, d.title as doc_title FROM comments c JOIN documents d ON c.document_id = d.id ORDER BY c.created_at DESC'
  );
  res.render('admin/comments', { comments });
});

router.post('/comments/delete/:id', async (req, res) => {
  await pool.execute('DELETE FROM comments WHERE id = ?', [req.params.id]);
  res.redirect('/admin/comments');
});

module.exports = router;
