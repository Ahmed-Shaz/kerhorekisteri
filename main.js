// members tulee data.js-tiedostosta (edellinen vaihe)
// tulostaa jokaisen jäsenen omalle rivilleen, ei palauta mitään
const printMembers = () => {     //Arrow Function
  let num = 1;   // rivinumero: 1, 2, 3, …  //Line number starts from 1
  for (const member of members) {     //Go through each member in the members array.
    // ehto-operaattori: paid true → "maksettu", muuten "maksamatta"
    const state = member.paid ? "maksettu" : "maksamatta";  // conditional operator: if paid is true → "maksettu", otherwise
    // esim. "1. Aino Korhonen (Oulu) – maksettu"
    console.log(`${num}. ${member.firstName} ${member.lastName} (${member.city}) – ${state}`); //Show one member in console with their number, name, city, and payment status.
    num++; //Increase num by 1 for the next member.
  }
};

printMembers(); //run the function to print all members to the console.

// palauttaa jäsenten määrän → esim. 6
const countMembers = () => members.length;  //Arrow function that returns the number of members in the members array.

// palauttaa uuden taulukon, jossa on annetun kaupungin jäsenet
const findByCity = (city) => { //Find members by city
  const result = [];  //Empty array to store members from the specified city.
  for (const member of members) { //Go through each member in the members array.
    if (member.city === city) result.push(member); //If the member's city matches the specified city, add them to the result array.
  }
  return result; //Return the array of members from the specified city.
};

console.log("Jäseniä yhteensä:", countMembers());   // Jäseniä yhteensä: 6 //Print the total number of members to the console.
// tulostaa taulukon Oulun jäsenistä: [{ … Aino … }, { … Sara … }]
console.log("Oulussa:", findByCity("Oulu")); //Print the array of members from Oulu to the console.