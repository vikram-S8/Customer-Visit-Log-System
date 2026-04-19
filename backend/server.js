const express = require('express');
const cors = require('cors');
const db = require('./database');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// --- API ENDPOINTS ---

// Dashboard Stats
app.get('/api/dashboard', (req, res) => {
    const today = new Date().toISOString().split('T')[0];
    
    db.get(`SELECT COUNT(*) as totalVisits FROM visits WHERE date(visit_date) = date('now')`, [], (err, visitsResult) => {
        if (err) return res.status(500).json({ error: err.message });
        
        db.get(`SELECT COUNT(*) as totalCustomers FROM customers`, [], (err, customersResult) => {
            if (err) return res.status(500).json({ error: err.message });
            
            res.json({
                totalVisitsToday: visitsResult.totalVisits,
                totalCustomers: customersResult.totalCustomers
            });
        });
    });
});

// Customers CRUD
app.get('/api/customers', (req, res) => {
    db.all(`SELECT * FROM customers ORDER BY created_at DESC`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.post('/api/customers', (req, res) => {
    const { name, phone, email, address } = req.body;
    db.run(`INSERT INTO customers (name, phone, email, address) VALUES (?, ?, ?, ?)`, 
        [name, phone, email, address], 
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ customer_id: this.lastID, name, phone, email, address });
        });
});

app.put('/api/customers/:id', (req, res) => {
    const { name, phone, email, address } = req.body;
    db.run(`UPDATE customers SET name = ?, phone = ?, email = ?, address = ? WHERE customer_id = ?`,
        [name, phone, email, address, req.params.id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: true, updated: this.changes });
        });
});

app.delete('/api/customers/:id', (req, res) => {
    db.run(`DELETE FROM customers WHERE customer_id = ?`, req.params.id, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, deleted: this.changes });
    });
});

// Staff
app.get('/api/staff', (req, res) => {
    db.all(`SELECT * FROM staff`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Visits CRUD
app.get('/api/visits', (req, res) => {
    const sql = `
        SELECT v.visit_id, v.visit_date, v.purpose, v.notes, c.name as customer_name, s.name as staff_name 
        FROM visits v 
        LEFT JOIN customers c ON v.customer_id = c.customer_id 
        LEFT JOIN staff s ON v.staff_id = s.staff_id
        ORDER BY v.visit_date DESC
    `;
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.post('/api/visits', (req, res) => {
    const { customer_id, staff_id, purpose, notes } = req.body;
    db.run(`INSERT INTO visits (customer_id, staff_id, purpose, notes) VALUES (?, ?, ?, ?)`,
        [customer_id, staff_id, purpose, notes],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ visit_id: this.lastID });
        });
});

// Auth mock
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    // VERY simple mock login check matching seed data
    db.get(`SELECT * FROM users WHERE username = ? AND password_hash = ?`, [username, password], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (row) {
            res.json({ success: true, role: row.role, username: row.username });
        } else {
            res.status(401).json({ success: false, error: "Invalid credentials" });
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
