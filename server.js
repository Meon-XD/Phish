const express = require('express');
const bodyParser = require('body-parser');
const app = express();

// Middleware
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

// Route untuk halaman utama
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Route untuk menangani form submission
app.post('/send-message', (req, res) => {
    const { name, email, message} = req.body;
    
    // Output pesan ke terminal
    console.log('New Message Received:');
    console.log('From:', name || 'Anonymous');
    console.log('Message:', message);
    console.log('Timestamp:', new Date().toLocaleString());
    console.log('-------------------\n\n');

    // Kirim response ke client
    res.send(`
        <h2>Message Sent!</h2>
        <p>Name: ${name || 'Anonymous'}</p>
        <p>email: ${ email|| 'Anonymous'}</p>
        <p>Message: ${message}</p>
        <a href="/">Send another message</a>
    `);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
