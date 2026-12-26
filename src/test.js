const candidates = [
  // 1. invalid: firstName is too short
  { id: 7, firstName: "A", lastName: "Testi", email: "a.testi@example.com", birthYear: 2000, city: "Oulu", paid: false },
  // 2. invalid: email has no @
  { id: 8, firstName: "Veera", lastName: "Testi", email: "asdf", birthYear: 2000, city: "Oulu", paid: false },
  // 3. invalid: birthYear is too low
  { id: 9, firstName: "Matti", lastName: "Testi", email: "matti.testi@example.com", birthYear: 1899, city: "Oulu", paid: false },
  // 4. invalid: birthYear is too high
  { id: 10, firstName: "Liisa", lastName: "Testi", email: "liisa.testi@example.com", birthYear: 2100, city: "Oulu", paid: false },
  // 5. invalid: email is already in use
  { id: 11, firstName: "Kalle", lastName: "Testi", email: "aino.korhonen@example.com", birthYear: 2000, city: "Oulu", paid: false },
  // 6. valid: all fields are valid
  { id: 12, firstName: "Sanna", lastName: "Testi", email: "sanna.testi@example.com", birthYear: 2000, city: "Oulu", paid: false },
  // 7. valid: all fields are valid
  { id: 13, firstName: "Jari", lastName: "Testi", email: "jari.testi@example.com", birthYear: 2000, city: "Oulu", paid: false }
];

for (const candidate of candidates) { // loop through each candidate and try to add them to the members list.
    try { // try to add the candidate to the members list.
        addMember(members, candidate); // if the candidate is valid, add them to the members list.
        console.log("OK"); // if the candidate is valid, log "OK" to the console.
    } catch (err) { // if the candidate is invalid, catch the error and log it to the console.
        if (!(err instanceof ValidationError)) throw err; // if the error is not a ValidationError, rethrow it.
        console.log(`Virhe kentässä ${err.field}: ${err.message}`); // if the error is a ValidationError, log the field and message to the console.
    }
}