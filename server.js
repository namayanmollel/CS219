require('dotenv').config()
const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 3000;
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected successfully"))
  .catch(error =>console.error(error));

  app.get('/', (req, res) => {
  res.send('Hello World!');
});

  app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});