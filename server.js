const express = require('express');
const path = require('path');
const app = express();


function workingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); 
  const hour = now.getHours();

  console.log(`Day of week: ${day} (0=Sun, 1=Mon,...), Hour: ${hour}`);

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next();
  } else {
    res.send('<h1>Sorry, available only Monday–Friday from 9:00 to 17:00.</h1>');
  }
}


app.use(workingHours);
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'home.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'services.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'contact.html'));
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
