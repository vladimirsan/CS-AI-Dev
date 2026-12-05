const { BasicStrategy } = require("passport-http");

function verifyCredentials(username, password, done) {
  // not very secure
  if (username === "kali" && password === "classroom-pass") {
    // Passport supplies done, a callback we call to report the result of the check.
    // null means the check ran without an error. The second argument is the signed-in user.
    return done(null, { username });
    // return done(null, { username: username });
  }
  // The check ran successfully here too. false tells Passport the credentials did not match.
  return done(null, false);
}

// The Basic strategy reads the username and password from the request header.
module.exports = new BasicStrategy(verifyCredentials);
