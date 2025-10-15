const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());


// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
}); 

// Sample route
app.get('/', (req, res) => {
  res.send('Hello World!');
});


module.exports = app;