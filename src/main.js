// src/main.js
// Connects events to logic and drawing. It does not calculate or draw anything itself.
import { members as initialData } from "./data.js";
import { addMember, removeMember, markAsPaid, filterBy, stats } from "./members.js";
import { ValidationError } from "./validation.js";
import { renderList, renderStats, showError } from "./ui.js";

let members = initialData; // state: all members
let searchTerm = "";       // state: text in the search box

// Draws the page from the state. Call it every time the state changes.
function update() {
  renderList(filterBy(members, searchTerm));
  renderStats(stats(members));
}

const form = document.querySelector("#form");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop the page reload

  // fields by their name attribute: f.firstName is <input name="firstName">
  const f = form.elements;
  const newMember = {
    id: Date.now(), // milliseconds since 1970 -> a unique id
    firstName: f.firstName.value.trim(),
    lastName: f.lastName.value.trim(),
    email: f.email.value.trim(),
    city: f.city.value.trim(),
    birthYear: Number(f.birthYear.value), // value is text, we need a number
    paid: false,
  };

  try {
    members = addMember(members, newMember); // validates, then returns a new array
    showError("");  // remove the old error message
    form.reset();   // clear all the fields
    update();       // draw again
  } catch (err) {
    // only validation errors are shown to the user, others are passed on
    if (!(err instanceof ValidationError)) throw err;
    showError(`${err.field}: ${err.message}`);
  }
});

// Delegation: one listener on the list handles all its buttons
document.querySelector("#list").addEventListener("click", (e) => {
  const button = e.target.closest("button[data-id]");
  if (!button) return; // click was not on a button

  const id = Number(button.dataset.id); // data-id is text, we need a number

  // data-action tells us what to do
  if (button.dataset.action === "remove") members = removeMember(members, id);
  if (button.dataset.action === "pay") members = markAsPaid(members, id);

  update(); // draw again from the new state
});

// Search box: save the text in the state, then draw again
document.querySelector("#search").addEventListener("input", (e) => {
  searchTerm = e.target.value;
  update();
});

update(); // first draw when the page loads