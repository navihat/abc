CREATE DATABASE IF NOT EXISTS hoctapdocs CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE hoctapdocs;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  role ENUM('admin','user') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE documents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  subject VARCHAR(100),
  file_path VARCHAR(255) NOT NULL,
  uploaded_by INT,
  view_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  document_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  content TEXT NOT NULL,
  rating TINYINT CHECK (rating BETWEEN 1 AND 5),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (document_id) REFERENCES documents(id) ON DELETE CASCADE
);

CREATE TABLE contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tài khoản admin mặc định (password: admin123)
INSERT INTO users (username, password, email, role) VALUES
('admin', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'admin@hoctap.vn', 'admin');

-- Dữ liệu mẫu
INSERT INTO documents (title, description, subject, file_path, uploaded_by, view_count) VALUES
('Giáo trình Toán Cao Cấp A1', 'Tài liệu học tập môn Toán Cao Cấp A1 dành cho sinh viên năm nhất', 'Toán học', 'sample1.pdf', 1, 120),
('Bài giảng Lập trình C', 'Slide bài giảng lập trình C cơ bản đến nâng cao', 'Lập trình', 'sample2.pdf', 1, 95),
('Giáo trình Vật Lý Đại Cương', 'Tài liệu Vật lý đại cương cho sinh viên kỹ thuật', 'Vật lý', 'sample3.pdf', 1, 78),
('Cơ sở Dữ liệu - Bài tập có lời giải', 'Bộ bài tập CSDL với đáp án chi tiết', 'Lập trình', 'sample4.pdf', 1, 210),
('Kinh tế Vi Mô - Lý thuyết và bài tập', 'Tổng hợp lý thuyết và bài tập kinh tế vi mô', 'Kinh tế', 'sample5.pdf', 1, 55),
('Hóa học Đại cương', 'Giáo trình hóa học đại cương học kỳ 1', 'Hóa học', 'sample6.pdf', 1, 42);
