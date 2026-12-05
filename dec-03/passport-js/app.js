const express = require("express");
const passport = require("passport");
const path = require("node:path");
const TemporaryLearningStrategy = require("./temporary-learning-strategy");

const server = express();
const port = process.env.PORT || 3010;

// Midddeware 1 -> strategy
passport.use(TemporaryLearningStrategy); // this configures passport to login in the way we want login
server.use(passport.initialize());  // this configures express
// Sets up the passport middleware to read the Authorization header and set req.user

server.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "login.html"));
});

// Passport reads the Authorization header on every request to this route.
// With valid credentials it sets req.user and calls the next handler.
server.get("/members", passport.authenticate("basic", { session: false }), (req, res) => {
  res.type("text").send(`Welcome, ${req.user.username}!`);
});

server.listen(port, () => console.log(`Open http://localhost:${port}`));
