const express = require("express");

const app = express();
const port = process.env.PORT || 3007;

const books = [
  { id: 1, title: "The Wild Robot", available: true },
  { id: 2, title: "A Wrinkle in Time", available: true },
  { id: 3, title: "The Hobbit", available: true }
];

app.get("/books", function (req, res) {
  res.json(books);
});

app.get("/books/:id", function (req, res) {
  const book = books.find((item) => item.id === Number(req.params.id));

  if (!book) {
    res.status(404).json({ error: "Book not found" });
    return;
  }

  res.json(book);
});

app.post("/books/:id/borrow", function (req, res) {
  const book = books.find((item) => item.id === Number(req.params.id));

  if (!book) {
    res.status(404).json({ error: "Book not found" });
    return;
  }

  book.available = false;
  res.json(book);
});

app.listen(port, function () {
  console.log(`Library API listening at http://localhost:${port}`);
});
