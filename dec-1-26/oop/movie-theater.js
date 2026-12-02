class MovieTheater {
  #availableSeats = { B3: true, B4: true };

  constructor() {}

  reserveSeat(label) {
    if (this.#availableSeats[label] !== true) {
      return false;
    }

    this.#availableSeats[label] = false;
    return true;
  }
}
