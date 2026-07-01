const express = require('express');
const app = express();
const port = 3000;


app.route('/').get((req, res) => {
  res.send('Hello World!');
});

app.route('/test').get((req, res) => {
  res.send('Hello from server!');
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});