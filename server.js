const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

app.get('/', (req, res) => {
    fs.readFile(path.join(__dirname, 'pages', 'home.html'), (err, data) => {
        if (err) {
            return res.status(500).send('Error loading Home Page');
        }
        res.type('html').send(data);
    });
});


app.get('/about', (req, res) => {
    fs.readFile(path.join(__dirname, 'pages', 'about.html'), (err, data) => {
        if (err) {
            return res.status(500).send('Error loading About Page');
        }
        res.type('html').send(data);
    });
});

app.get('/contact', (req, res) => {
    fs.readFile(path.join(__dirname, 'pages', 'contact.html'), (err, data) => {
        if (err) {
            return res.status(500).send('Error loading Contact Page');
        }
        res.type('html').send(data);
    });
});


app.listen(3000, () => {
    console.log('Express server running on port 3000');
});