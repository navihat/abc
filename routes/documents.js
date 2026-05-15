const express = require('express');
const router = express.Router();
const pool = require('../config/db');

router.get('/', async (req, res) => {
  const { subject, q } = req.query;
  let sql = 'SELECT * FROM documents WHERE 1=1';
  const params = [];
  if (subject) { sql += ' AND subject = ?'; params.push(subject); }
  if (q) { sql += ' AND (title LIKE ? OR description LIKE ?)'; params.push(`%${q}%`, `%${q}%`); }
  sql += ' ORDER BY created_at DESC';
  const [docs] = await pool.execute(sql, params);
  const [subjects] = await pool.execute('SELECT DISTINCT subject FROM documents WHERE subject IS NOT NULL ORDER BY subject');
  res.render('documents', { docs, subjects, q: q || '', selectedSubject: subject || '' });
});

router.get('/:id', async (req, res) => {
  const [rows] = await pool.execute(
    'SELECT d.*, u.username FROM documents d LEFT JOIN users u ON d.uploaded_by = u.id WHERE d.id = ?',
    [req.params.id]
  );
  if (!rows.length) return res.status(404).render('404');
  const doc = rows[0];
  await pool.execute('UPDATE documents SET view_count = view_count + 1 WHERE id = ?', [doc.id]);
  const [comments] = await pool.execute('SELECT * FROM comments WHERE document_id = ? ORDER BY created_at DESC', [doc.id]);
  const [related] = await pool.execute('SELECT * FROM documents WHERE subject = ? AND id != ? LIMIT 4', [doc.subject, doc.id]);
  res.render('document', { doc, comments, related });
});

module.exports = router;
