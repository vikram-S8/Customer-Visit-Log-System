-- seed.sql
-- Sample data insertion

-- Insert Staff
INSERT INTO staff (name, role) VALUES 
('Alice Johnson', 'Manager'),
('Bob Smith', 'Sales Representative'),
('Charlie Davis', 'Store Associate');

-- Insert Users (admin / admin and user / user for simplicity, note: we'd usually use bcrypt hashes, but using plain 'admin' or an md5-like hash. We will use a mock hash or just rely on backend to create proper hashes if needed. For this sample, let's use plain text but in production it would be hashed. In our Node backend we will use a dummy check or bcrypt.)
-- password for admin is 'admin123', password for user is 'user123' (we'll implement the hash in node later or use a basic comparison for the college project)
INSERT INTO users (username, password_hash, role) VALUES 
('admin', 'admin123', 'admin'),
('user1', 'user123', 'user');

-- Insert Customers
INSERT INTO customers (name, phone, email, address) VALUES 
('John Doe', '555-0101', 'john.doe@example.com', '123 Elm Street, NY'),
('Jane Roe', '555-0102', 'jane.roe@example.com', '456 Oak Avenue, CA'),
('Emily Chen', '555-0103', 'emily.c@example.com', '789 Pine Road, TX'),
('Michael Brown', '555-0104', 'mike.b@example.com', '321 Maple Drive, FL'),
('Sarah Wilson', '555-0105', 'swilson@example.com', '654 Birch Court, WA');

-- Insert Visits
INSERT INTO visits (customer_id, staff_id, visit_date, purpose, notes) VALUES 
(1, 2, datetime('now', '-2 days'), 'Product Inquiry', 'Customer asked about the new product line.'),
(2, 3, datetime('now', '-1 day'), 'Purchase', 'Purchased laptop and accessories.'),
(3, 1, datetime('now'), 'Complaint', 'Issue with previous purchase, resolved.'),
(1, 2, datetime('now', '-5 days'), 'Consultation', 'General discussion about services.'),
(4, 3, datetime('now', '-10 days'), 'Inquiry', 'Looking for enterprise pricing.'),
(5, 2, datetime('now'), 'Purchase', 'Bought a bunch of stationery.');
