const express = require("express");
const passport = require("passport");
const path = require("node:path");
const TemporaryLearningStrategy = require("./temporary-learning-strategy");

const app = express();
const port = process.env.PORT || 3010;

passport.use(TemporaryLearningStrategy);
app.use(passport.initialize());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "login.html"));
});

// Passport reads the Authorization header on every request to this route.
// With valid credentials it sets req.user and calls the next handler.
app.get("/members", passport.authenticate("basic", { session: false }), (req, res) => {
  res.type("text").send(`Welcome, ${req.user.username}!`);
});

app.listen(port, () => console.log(`Open http://localhost:${port}`));
