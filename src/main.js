
import { members as initialData } from "./data.js"; 
import { addMember, removeMember, markAsPaid, filterBy, stats } from "./members.js"; 
import { ValidationError } from "./validation.js";
import { renderList, renderStats, showError } from "./ui.js";

let members = initialData; 
let searchTerm = "";       


function update() {
  renderList(filterBy(members, searchTerm));
  renderStats(stats(members));
}

const form = document.querySelector("#form");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop the page reload

 
  const f = form.elements;
  const newMember = {
    id: Date.now(), 
    firstName: f.firstName.value.trim(),
    lastName: f.lastName.value.trim(),
    email: f.email.value.trim(),
    city: f.city.value.trim(),
    birthYear: Number(f.birthYear.value), 
    paid: false,
  };

  try {
    members = addMember(members, newMember); 
    showError("");  
    form.reset();   
    update();       
  } catch (err) {
    
    if (!(err instanceof ValidationError)) throw err;
    showError(`${err.field}: ${err.message}`);
  }
});


document.querySelector("#list").addEventListener("click", (e) => {
  const button = e.target.closest("button[data-id]");
  if (!button) return; 

  const id = Number(button.dataset.id); 

  
  if (button.dataset.action === "remove") members = removeMember(members, id);
  if (button.dataset.action === "pay") members = markAsPaid(members, id);

  update(); 
});


document.querySelector("#search").addEventListener("input", (e) => {
  searchTerm = e.target.value;
  update();
});

update(); 