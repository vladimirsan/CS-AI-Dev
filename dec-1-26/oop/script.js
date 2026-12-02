const MovieTheater = require("./movie-theater");

const theater = new MovieTheater();

const movieTheater = new MovieTheater();



console.log("First request for F4", theater.reserveSeat("F4")); // true
// console.log("Second request for B4", theater.reserveSeat("B4")); // false
// console.log("Request for B3", theater.reserveSeat("B3")); // true
