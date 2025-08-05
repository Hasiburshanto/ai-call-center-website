// server.js

const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const expressLayouts = require('express-ejs-layouts'); // Correct: Import the layout package

const app = express();
const PORT = 3000;

// Set EJS as the templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Correct: Use the express-ejs-layouts middleware
app.use(expressLayouts);
// Correct: Tell express-ejs-layouts to use 'layout.ejs' as the main template
app.set('layout', 'layout.ejs');

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// --- ROUTES ---

// Login Page Route
app.get('/', (req, res) => {
    res.render('login', { title: 'লগইন করুন' });
});

// Dashboard Page Route
app.get('/dashboard', (req, res) => {
    res.render('dashboard', { title: 'স্বাগতম!' });
});

// Data Submission Page Route
app.get('/submit', (req, res) => {
    res.render('submission', { title: 'ডেটা দিন' });
});

// Audio Submission Page Route
app.get('/submit/audio', (req, res) => {
    res.render('audio_submission', { title: 'অডিও দিন' });
});

// Text Submission Page Route
app.get('/submit/text', (req, res) => {
    res.render('text_submission', { title: 'টেক্সট দিন' });
});

// --- API Endpoints (Mocked) ---
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    if (email && password) {
        console.log(`Login attempt: ${email}`);
        res.status(200).json({ success: true, message: 'Login successful' });
    } else {
        res.status(400).json({ success: false, message: 'Invalid credentials' });
    }
});

app.post('/api/data/text', (req, res) => {
    const { conversation, context } = req.body;
    console.log('Received text submission:', { conversation, context });
    res.status(200).json({ success: true, message: 'Text data received' });
});

app.post('/api/data/audio', (req, res) => {
    console.log('Received audio submission');
    res.status(200).json({ success: true, message: 'Audio data received' });
});


// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});