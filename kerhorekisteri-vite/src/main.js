// src/main.js
// This is the main file: it connects the data, the logic and the screen.

// The fake server that gives us the member list (slowly, sometimes failing)
import { fetchInitialData } from "./api.js";
// Functions that work on the member list (add, remove, pay, search, statistics)
import { addMember, removeMember, markAsPaid, filterBy, stats } from "./members.js";
// Our own error type for wrong form input
import { ValidationError } from "./validation.js";
// Functions that draw things on the page
import { renderList, renderStats, showError, showState } from "./ui.js";

// State: the member list is empty until the data arrives
let members = [];
// State: the text the user has typed in the search box
let searchTerm = "";

// Redraws the member list and the statistics from the current state
function update() {
  // Show only the members that match the search text
  renderList(filterBy(members, searchTerm));
  // Show the statistics of all members
  renderStats(stats(members));
}

// ----- Add member form -----

// Find the form on the page
const form = document.querySelector("#form");

// Run this when the form is submitted
form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop the page reload

  // All input fields of the form, found by their name
  const f = form.elements;
  // Build a new member object from what the user typed
  const newMember = {
    id: Date.now(), // current time in ms works as a unique id
    firstName: f.firstName.value.trim(), // trim removes extra spaces
    lastName: f.lastName.value.trim(),
    email: f.email.value.trim(),
    city: f.city.value.trim(),
    birthYear: Number(f.birthYear.value), // text to number
    paid: false, // a new member has not paid yet
  };

  try {
    // Add the member (this throws a ValidationError if the data is wrong)
    members = addMember(members, newMember);
    showError(""); // clear the old error message
    form.reset(); // empty the form fields
    update(); // redraw the list and statistics
  } catch (err) {
    // If it is some other kind of error, do not hide it
    if (!(err instanceof ValidationError)) throw err;
    // Show which field is wrong and why
    showError(`${err.field}: ${err.message}`);
  }
});

// ----- Buttons inside the list (remove / paid) -----

// One listener on the whole list handles all buttons
document.querySelector("#list").addEventListener("click", (e) => {
  // Find the button that was clicked (it must have a data-id)
  const button = e.target.closest("button[data-id]");
  if (!button) return; // the click was not on a button

  // The id of the member this button belongs to
  const id = Number(button.dataset.id);

  // Remove the member or mark the member as paid
  if (button.dataset.action === "remove") members = removeMember(members, id);
  if (button.dataset.action === "pay") members = markAsPaid(members, id);

  update(); // redraw the list and statistics
});

// ----- Search box -----

// Run this every time the user types in the search box
document.querySelector("#search").addEventListener("input", (e) => {
  searchTerm = e.target.value; // save the typed text
  update(); // redraw with the filtered list
});

// ----- Loading the data (new in step 5) -----

// Show a loading message while we wait for the "server"
showState("Ladataan…");

fetchInitialData()
  // Success: data is the member list
  .then((data) => {
    members = data; // save the data into our state
    showState(""); // remove the loading message
    update(); // draw the list and statistics
  })
  // Failure: show the error message instead of the loading message
  .catch((err) => showState(err.message));