const express = require('express');
const passport = require("passport");
const passportHttp = require("passport-http");
const jwt = require("jsonwebtoken");


process.loadEnvFile(__dirname + "/.env");

const signingKey = process.env.JWT_SECRET;
if (!signingKey) {
  throw new Error("Set JWT_SECRET in .env before starting the demo.");
}

const app = express();
app.use(passport.initialize());

const student = { id: "1", username: "student" };
const demoPassword = "classroom";

// Let's write the callback
// we use the done function to communicate back to passport if the user is authenticated or not
function verifyClassromCredentials(username, password, done) {
   const usernameMatches = username === student.username;
   const passwordMatches = password === demoPassword;

  if (usernameMatches && passwordMatches) { // AND
    done(null, student); // second argument in the authenticated user object
    // later we'll have a real user here
  } else {
    done(null, false);
  }
}

// https://www.passportjs.org/docs/
const basicStrategy = new passportHttp.BasicStrategy(verifyClassromCredentials);
passport.use(basicStrategy);


const authenticateWithBasicMiddleware = passport.authenticate("basic", { session: false });

// signingAlgorithm is the algorithm used to sign the JWTs. HS256 is a symmetric algorithm that uses a shared secret key.
const signingAlgorithm = "HS256";
// tokenLifetimeSeconds is the duration (in seconds) for which the JWT is valid. After this time, the token will expire and the user will need to log in again to obtain a new token.
const tokenLifetimeSeconds = 15 * 60;


app.post("/login", authenticateWithBasicMiddleware, (request, response) => {
  // I want passport to handle the authentication
  // List of things I need
  // Middleware
  // Strategy
  // Callback for the strategy to use
  // If I run this code that means I was able to authenticate

  // authenticatedWithBasicMiddleware will happen before my route
    const tokenPayload = { sub: req.user.id };
  // we need to sign the token because the payload is not encrypted and can be read by anyone. Signing the token ensures that it has not been tampered with and can be trusted by the server.
  const token = jwt.sign(tokenPayload, signingKey, {
    algorithm: signingAlgorithm,
    expiresIn: tokenLifetimeSeconds,
  });

  // we do this because the token is sensitive information and should not be cached by the browser or any intermediate caches. 
  res.set("Cache-Control", "no-store");
  res.json({ token });
});


// Tokens have a header, and payload. The header defines things like the algo used to create it, and the payload is the data we send to the client.

const port = process.env.PORT || 3020;
app.listen(port, "127.0.0.1", () => {
  console.log(`Demo running at http://127.0.0.1:${port}`);
})