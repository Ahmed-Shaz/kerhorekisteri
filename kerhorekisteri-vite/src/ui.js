
export function renderList(members) { // members is an array of member objects to be displayed in the list.
  const list = document.querySelector("#list"); // select the HTML element with the id "list" to display the members in.
  list.replaceChildren(); // remove all existing child elements from the list element to prepare for rendering the new list of members.
  for (const member of members) { // loop through each member in the members array to create and display their information in the list.
    const li = document.createElement("li"); // create a new list item element for each member to display their information.
    li.classList.toggle("unpaid", !member.paid); // toggle the "unpaid" class on the list item element based on whether the member has paid or not. If the member has not paid, the "unpaid" class will be added to the list item element.
    const name = document.createElement("span"); // create a new span element to display the member's name in the list item element.
    name.textContent = `${member.firstName} ${member.lastName} (${member.city ?? "?"})`;  // set the text content of the span element to the member's first and last name.
    li.append(name, button("Maksettu", "pay", member.id), button("Poista", "remove", member.id)); // append the span element and two button elements to the list item element. The first button is for marking the member as paid, and the second button is for removing the member from the list.
    list.append(li); // append the list item element to the list element to display the member's information in the list.
  }
}


function button(text, action, id) { // text is the text to be displayed on the button, action is the action to be performed when the button is clicked, id is the id of the member associated with the button.
  const b = document.createElement("button"); // create a new button element to be displayed in the list item element.
  b.textContent = text; // set the text content of the button element to the specified text.
  b.dataset.action = action; // set the data-action attribute of the button element to the specified action. This attribute can be used to identify the action to be performed when the button is clicked.
  b.dataset.id = id; // set the data-id attribute of the button element to the specified id. This attribute can be used to identify the member associated with the button when it is clicked.
  return b; // return the button element to be appended to the list item element in the renderList function.
}


export function showError(message) { // message is the error message to be displayed in the error element.
  document.querySelector("#error").textContent = message;  // select the HTML element with the id "error" and set its text content to the specified error message to display it to the user.
}

// Writes the statistics into #stats
export function renderStats(s) { // s is an object containing statistics about the members, such as the total number of members, the number of paid and unpaid members, and the number of members in each city.
  const cities = Object.entries(s.byCity) // convert the byCity object into an array of key-value pairs, where each key is a city name and each value is the number of members in that city.
    .map(([city, count]) => `${city}: ${count}`) // map each key-value pair to a string in the format "city: count" to display the number of members in each city.
    .join(", "); // join the array of strings into a single string, with each city and count separated by a comma and a space, to display all the cities and their member counts in a single line.

  document.querySelector("#stats").textContent = // select the HTML element with the id "stats" and set its text content to a string containing the total number of members, the number of paid and unpaid members, and the list of cities and their member counts to display the statistics to the user.
    `Jäseniä ${s.count} · maksaneita ${s.paidMembers} · maksamattomia ${s.unpaidMembers} · ${cities}`; // display the statistics in the format "Jäseniä count · maksaneita paidMembers · maksamattomia unpaidMembers · cities" to provide a summary of the member statistics to the user.
}

// Writes a short message (loading or error) into the status paragraph
export function showState(text) {
  // Find the paragraph with id "status"
  const statusElement = document.querySelector("#status");
  // Put the given text inside it
  statusElement.textContent = text;
}