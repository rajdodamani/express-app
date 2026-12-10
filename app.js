const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello from Express on macOS! Enjoy your development!');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
