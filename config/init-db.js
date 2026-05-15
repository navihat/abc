const Database = require('better-sqlite3');
const path = require('path');
const bcrypt = require('bcryptjs');

const db = new Database(path.join(__dirname, '../hoctapdocs.db'));
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    role TEXT DEFAULT 'user' CHECK(role IN ('admin','user')),
    created_at TEXT DEFAULT (datetime('now','localtime'))
  );

  CREATE TABLE IF NOT EXISTS documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    subject TEXT,
    file_path TEXT NOT NULL,
    uploaded_by INTEGER,
    view_count INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now','localtime')),
    updated_at TEXT DEFAULT (datetime('now','localtime')),
    FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    document_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    content TEXT NOT NULL,
    rating INTEGER CHECK(rating BETWEEN 1 AND 5),
    created_at TEXT DEFAULT (datetime('now','localtime')),
    FOREIGN KEY (document_id) REFERENCES documents(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now','localtime'))
  );
`);

// Chỉ seed dữ liệu nếu chưa có
const adminExists = db.prepare("SELECT id FROM users WHERE username = 'admin'").get();
if (!adminExists) {
  const hash = bcrypt.hashSync('admin123', 10);
  db.prepare("INSERT INTO users (username, password, email, role) VALUES (?, ?, ?, ?)").run(
    'admin', hash, 'admin@hoctap.vn', 'admin'
  );

  const docs = [
    ['Giáo trình Toán Cao Cấp A1', 'Tài liệu học tập môn Toán Cao Cấp A1 dành cho sinh viên năm nhất.', 'Toán học', 'sample.pdf', 1, 120],
    ['Bài giảng Lập trình C cơ bản đến nâng cao', 'Slide bài giảng lập trình C từ cơ bản đến nâng cao, kèm bài tập.', 'Lập trình', 'sample.pdf', 1, 95],
    ['Giáo trình Vật Lý Đại Cương', 'Tài liệu Vật lý đại cương cho sinh viên kỹ thuật học kỳ 1.', 'Vật lý', 'sample.pdf', 1, 78],
    ['Cơ sở Dữ liệu - Bài tập có lời giải', 'Bộ bài tập CSDL đầy đủ với đáp án và giải thích chi tiết từng bước.', 'Lập trình', 'sample.pdf', 1, 210],
    ['Kinh tế Vi Mô - Lý thuyết và bài tập', 'Tổng hợp lý thuyết kinh tế vi mô và bài tập ôn thi.', 'Kinh tế', 'sample.pdf', 1, 55],
    ['Hóa học Đại cương - Học kỳ 1', 'Giáo trình hóa học đại cương đầy đủ cho học kỳ 1.', 'Hóa học', 'sample.pdf', 1, 42],
    ['Giải tích 1 - Tổng hợp lý thuyết', 'Toàn bộ lý thuyết giải tích 1 kèm ví dụ minh họa.', 'Toán học', 'sample.pdf', 1, 88],
    ['Lập trình Python cho người mới bắt đầu', 'Học Python từ zero, phù hợp cho sinh viên không có nền tảng lập trình.', 'Lập trình', 'sample.pdf', 1, 145],
  ];
  const insertDoc = db.prepare('INSERT INTO documents (title, description, subject, file_path, uploaded_by, view_count) VALUES (?, ?, ?, ?, ?, ?)');
  docs.forEach(d => insertDoc.run(...d));

  // Thêm vài bình luận mẫu
  db.prepare("INSERT INTO comments (document_id, name, email, content, rating) VALUES (1, 'Nguyễn Văn A', 'a@gmail.com', 'Tài liệu rất hay và dễ hiểu, cảm ơn bạn!', 5)").run();
  db.prepare("INSERT INTO comments (document_id, name, email, content, rating) VALUES (1, 'Trần Thị B', 'b@gmail.com', 'Nội dung đầy đủ, phù hợp cho ôn thi.', 4)").run();
  db.prepare("INSERT INTO comments (document_id, name, email, content, rating) VALUES (4, 'Lê Văn C', 'c@gmail.com', 'Bài tập có giải chi tiết rất hữu ích!', 5)").run();

  console.log('✅ Database đã được khởi tạo với dữ liệu mẫu');
}

module.exports = db;
