const express = require('express');
const router = express.Router();
const pool = require('../config/db');

router.get('/', async (req, res) => {
  const [featured] = await pool.execute('SELECT * FROM documents ORDER BY view_count DESC LIMIT 6');
  const [recent] = await pool.execute('SELECT * FROM documents ORDER BY created_at DESC LIMIT 6');
  res.render('index', { featured, recent });
});

module.exports = router;
