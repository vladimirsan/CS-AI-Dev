// Encapsulationa
// Abstraction -> CHoosing what information to show to 'REST' of the system
// Information Hiding -> Way to actually hide/show the information
class MovieTheater {
  // # means private variables or functions
  // Movie theater is abstracting the intenal implementation
  // away from the rest of the system
  // This is private  PRIVATE DATA
  #availableSeats = { B3: true, B4: true };
  #secretValue = "Kali is cute";

  constructor() {}


  // This is a PUBLIC FUNCTION
  reserveSeat(label) {
    // This line works because I'm inside the class and I have access to private data
    console.log(this.#availableSeats);
    if (this.#availableSeats[label] !== true) {
      return false;
    }

    this.#availableSeats[label] = false;
    return true;
  }
}


module.exports = MovieTheater;