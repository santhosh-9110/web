require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const db = require('./database'); // Import database configuration

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors()); // Allow requests from our frontend

// Nodemailer Transporter Setup
const transporter = nodemailer.createTransport({
    service: 'gmail', // Ensure you use Google App Passwords if using Gmail
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

app.post('/send-message', async (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'Please provide name, email, and message.' });
    }

    try {
        // 1. Save message to SQLite database
        const insertQuery = `INSERT INTO messages (name, email, message) VALUES (?, ?, ?)`;
        db.run(insertQuery, [name, email, message], async function (err) {
            if (err) {
                console.error('Error saving to database:', err.message);
                return res.status(500).json({ error: 'Failed to save message to database.' });
            }

            console.log(`A row has been inserted with rowid ${this.lastID}`);

            // 2. Send email via Nodemailer
            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: '25DTSA52@KRISTUJAYANTI.COM', // Target email from original source
                subject: `New Portfolio Message from ${name}`,
                text: `You have received a new message from your portfolio contact form.\n\nName: ${name}\nEmail: ${email}\nMessage:\n${message}`,
                replyTo: email
            };

            try {
                await transporter.sendMail(mailOptions);
                res.status(200).json({ success: 'Message saved to database and email sent successfully!' });
            } catch (emailError) {
                console.error('Error sending email:', emailError);
                // Message is in DB but email failed. We can still inform the user.
                res.status(200).json({ success: 'Message saved to database, but failed to send email.', emailError: true });
            }
        });

    } catch (error) {
        console.error('Unexpected error:', error);
        res.status(500).json({ error: 'An unexpected error occurred.' });
    }
});

app.get('/messages', (req, res) => {
    // API endpoint to retrieve all messages from the database
    db.all(`SELECT * FROM messages ORDER BY created_at DESC`, [], (err, rows) => {
        if (err) {
            console.error('Error fetching messages:', err.message);
            return res.status(500).json({ error: 'Failed to retrieve messages.' });
        }
        res.status(200).json({ messages: rows });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
