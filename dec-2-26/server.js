const express = require("express");

const app = express();
const port = process.env.PORT || 3000;
const notes = [];

app.get("/health", (request, response) => {
    response.json({ status: "ok" });
});

app.get("/notes", (request, response) => {
    response.json(notes);
});

app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
});
