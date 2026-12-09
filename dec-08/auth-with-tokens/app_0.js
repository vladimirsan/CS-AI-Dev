const express = require('express');
const passport = require("passport");


const app = express();
app.use(passport.initialize());

const port = process.env.PORT || 3020;
app.listen(port, "127.0.0.1", () => {
  console.log(`Demo running at http://127.0.0.1:${port}`);
})