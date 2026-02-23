const express = require('express');
const app = express();
const port = 5000;

// یک مسیر ساده
app.get('/', (req, res) => {
  res.send('Hello World!!');
});

// شروع سرور
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});