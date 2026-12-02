const theater = new MovieTheater();

console.log("First request for B4", theater.reserveSeat("B4")); // true
console.log("Second request for B4", theater.reserveSeat("B4")); // false
console.log("Request for B3", theater.reserveSeat("B3")); // true
