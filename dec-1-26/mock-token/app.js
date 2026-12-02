const express = require("express");

const app = express();
const port = process.env.PORT || 3009;
const notes = [
  { id: 1, title: "Kali traces middleware", createdBy: "Kali" },
  { id: 1, title: "Kali 2", createdBy: "Kali" },
];
let nextId = 2;

// One fixed classroom account makes both requests easy to trace.
// 1 -- passwords are in memory
// 2 -- passwords are naked
const demoUser = { username: "kali", password: "kali", name: "Kali", token: "kali-token" };

// Middleware
// -------------------

app.use(express.json());

function requestLogger(req, res, next) {
  console.log(`${req.method} ${req.path}`);
  next();
}

function requireTitle(req, res, next) {
  const title = req.body?.title;
  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "A note title is required." });
  }
  next();
}

app.use(requestLogger);

function readBasicCredentials(req) {
  const authorization = req.get("Authorization") || "";
  console.log(`Authorization Header -> ${authorization}`);

  if (!authorization.toLowerCase().startsWith("basic ")) {
    return "";
  }

  const encodedCredentials = authorization.slice("Basic ".length).trimStart();
  try {
    // atob decodes the Base64 text curl sent: "a2FsaTprYWxp" becomes "kali:kali".
    const finalUserNameAndPassword = atob(encodedCredentials);
    console.log(`The decoded username:password is ${finalUserNameAndPassword}`);
    return finalUserNameAndPassword;
  } catch {
    return "";
  }
}


// "Bearer kali-token" gives us the token "kali-token".
function readBearerToken(req) {
  // gets either the header of the request or an empty string
  const authorization = req.get("Authorization") || "";
  if (!authorization.toLowerCase().startsWith("bearer ")) {
    return "";
  }
  // extracting the token value
  return authorization.slice("Bearer ".length).trimStart();
}

function requireDemoToken(req, res, next) {
  const tokenExtractedFromRequest = readBearerToken(req);
  // something that looks like "Bearer token"
  // is going to be compared with the value I have stored
  if (tokenExtractedFromRequest !== "any-naked-string-for-now") {
    const error = new Error("Missing or invalid demo token.");
    res.set("WWW-Authenticate", "Bearer");
    error.status = 401;
    return next(error);
  }

  req.user = { name: demoUser.name };
  next();
}

// -------------------
// Routes

// Public Route
app.post("/login", (req, res) => {
  const suppliedCredentials = readBasicCredentials(req);

  // console.log(suppliedCredentials);

  // basic auth sends credentials in this format
  // username:password
  const expectedCredentials = demoUser.username + ":" + demoUser.password; // kali:kali

  if (suppliedCredentials !== expectedCredentials) {
    // res.set("WWW-Authenticate", 'Basic realm="Classroom"'); // Authentication Complete
    return res.status(401).json({ error: "Valid Basic credentials are required." });
  }

  // res.set("Cache-Control", "no-store");
  // naked tokens ->
  res.json({ token: 'any-naked-string-for-now' });
});

app.get("/notes", requireDemoToken, (req, res) => {

  // from the point of view of this function, we are just sending the response
  res.json(notes);

});

app.post("/notes", requireDemoToken, requireTitle, (req, res) => {
  const note = {
    id: nextId,
    title: req.body.title.trim(),
    createdBy: req.user.name
  };
  notes.push(note);
  nextId += 1;
  res.status(201).json(note);
});

app.get("/notes/:id", requireDemoToken, (req, res, next) => {
  const requestedId = Number(req.params.id);
  const note = notes.find((item) => item.id === requestedId);
  if (!note) {
    const error = new Error("Note not found.");
    error.status = 404;
    return next(error);
  }
  res.json(note);
});

// -------------------
// Error Middleware
app.use((error, req, res, next) => {
  console.error(`Error on ${req.method} ${req.path}:`, error.message);
  res.status(error.status || 500).json({ error: error.message });
});

// Is constantly checking if we have a new request, and starting the process flow
app.listen(port, () => {
  console.log(`Mock auth demo listening at http://localhost:${port}`);
});
