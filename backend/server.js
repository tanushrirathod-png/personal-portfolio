const express = require('express');
const path = require('path');
const db = require('./database');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect Frontend
const frontendPath = path.join(__dirname, '..');
app.use(express.static(frontendPath));
app.get('/', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
});

// Test Backend Connection
app.get('/api/message', (req, res) => {
    res.json({
        message: 'Backend connected successfully!'
    });
});

// Save Contact Form Data
app.post('/api/contact', (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                message: 'Please fill all fields.'
            });
        }

        const statement = db.prepare(`
            INSERT INTO contacts (name, email, message)
            VALUES (?, ?, ?)
        `);

        statement.run(name, email, message);
        console.log('Saved contact:', name, email, message);

        res.json({
            message: 'Your message has been saved successfully!'
        });

    } catch (error) {
        console.error('Database Error:', error);

        res.status(500).json({
            message: 'Database error. Please try again.'
        });
    }
});

// Start Server
app.listen(3000, () => {
    console.log('SQLite database connected successfully!');
    console.log('Portfolio server running on port 3000');
});
