const express = require('express');

const app = express();
const PORT = 3000;

app.use((req, res, next) => {
  res.setHeader('Content-Type', 'application/json');
  next();
});

app.get('/', (req, res) => {
  res.status(200).json({ message: "API is running" });
});

app.get('/health', (req, res) => {
  res.status(200).json({ message: "healthy" });
});

app.get('/me', (req, res) => {
  res.status(200).json({
    name: "Favour Nnennaya Azunda",
    email: "kingsleyfavour1974@gmail.com",
    github: "https://github.com/Favourking-dev"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
