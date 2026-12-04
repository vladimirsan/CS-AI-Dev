const express = require("express");

const server = express();
const port = process.env.PORT || 3007;
// process.env.PORT || 3007; A OR B
// 3000 || 3007 -> 3000
// undefined || 3007 -> 3007

const books = [
  { id: 1, title: "The Wild Robot", available: true },
  { id: 2, title: "A Wrinkle in Time", available: true },
  { id: 3, title: "The Hobbit", available: true }
];

server.get("/books", function (req, res) {
  res.json(books);
});

// setting up the server
// set up endpoints / routes / handler
// HTTP VERB -> GET, POST, PUT, DELETE
// HTTP PATH -> /books, /books/:id, /books/:id/borrow
// in postmant -> http://localhost:3007/books/:id -> http://localhost:3007/books/25

server.get("/books/:id", function (req, res) {
  const book = books.find((item) => item.id === Number(req.params.id));

  if (!book) {
    res.status(404).json({ error: "Book not found" });
    return;
  }

  res.json(book);
});

server.post("/books/:id/borrow", function (req, res) {
  const book = books.find((item) => item.id === Number(req.params.id));

  if (!book) {
    res.status(404).json({ error: "Book not found" });
    return;
  }

  book.available = false;
  res.json(book);
});

server.put("/books/:id", function (request, response) {
  const indexFound = books.findIndex((currentBook) => currentBook.id === Number(request.params.id));

  if(indexFound < 0) {
    response.status(404).json({ error: "Book not found" });
    return;
  }
  books[indexFound].title = request.body.title;  
  books[indexFound].available = request.body.available;
  response.json(books[indexFound]);

  // TODO: Implement this code
  // 1. Find the book by id
  // books.findIndex
  // update the book with the new data at the right index
  // new data in req.body.title req.body.available
});

server.listen(port, function () {
  console.log(`Library API listening at http://localhost:${port}`);
});
