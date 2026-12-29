import { validateMember, ValidationError } from "./validation.js"; // import the validateMember function and ValidationError class from the validation.js file.

// return a new list with the new member added to the end of the list.
export const addMember = (list, member) => { // list is an array of members, member is an object with the new member's data.
  validateMember(member); // validate the new member's data before adding it to the list.
  if (list.some(existing => existing.email === member.email)) { // check if the new member's email already exists in the list.
    throw new ValidationError("email", "Sähköpostiosoite on jo käytössä"); // if the email already exists, throw a ValidationError.
  }
    return [...list, member]; // return a new array with the new member added to the end of the list.
};

export const removeMember = (list, id) => { // list is an array of members, id is the id of the member to be removed.
    return list.filter(member => member.id !== id); // return a new array with the member with the given id removed from the list.
};

export const markAsPaid = (list, id) => list.map(member => member.id === id ? { ...member, paid: true } : member);
 // list is an array of members, id is the id of the member to be marked as paid.

 export const filterBy = (list, searchTerm = "") => { // list is an array of members, searchTerm is a string to filter the members by..
  const term = searchTerm.trim().toLowerCase(); // remove whitespace from the beginning and end of the search term and convert it to lowercase.
  if (term === "") return list; // if the search term is empty, return the original list.
  return list.filter(({ firstName, lastName, city }) => // return a new array with the members that match the search term.
    [firstName, lastName, city].some(field => field.toLowerCase().includes(term)) // check if any of the fields (firstName, lastName, city) include the search term.
  );
};

export const stats = (list, year = 2026) => { // list is an array of members, year is the current year (default is 2026).
  const count = list.length; // get the number of members in the list.
  const paidMembers = list.filter(member => member.paid).length; // get the number of members that have paid.
  const unpaidMembers = count - paidMembers; // get the number of members that have not paid.
  const totalAge = list.reduce((sum, member) => sum + (year - member.birthYear), 0); // calculate the total age of all members by subtracting their birth year from the current year and summing it up.
  const averageAge = count === 0 ? 0 : Math.round(totalAge / count * 10) / 10; // calculate the average age of the members by dividing the total age by the number of members and rounding it to one decimal place.
  const byCity = list.reduce((acc, member) => { // create an object with the number of members in each city.
    acc[member.city] = (acc[member.city] ?? 0) + 1; // if the city is already in the object, increment its value by 1, otherwise set it to 1.
    return acc; // return the accumulator object for the next iteration.
  }, {}); // initialize the accumulator object as an empty object.
  return { count, paidMembers, unpaidMembers, averageAge, byCity }; // return an object with the statistics of the members.
};