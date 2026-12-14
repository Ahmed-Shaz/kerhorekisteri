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

// test: adding a member must not change the original list
// const newList = addMember(members, { id: 7, firstName: "Veera", city: "Kemi", birthYear: 2008, paid: false }); //Add a new member to the members array and store the result in newList. This should not change the original members array.
// console.log(newList.length, members.length); // tulostaa 7 6, koska alkuperäinen lista ei muutu //Prints the lengths of newList and members to the console. It should show 7 for newList and 6 for members, indicating that the original list has not changed.
// console.log(removeMember(members, 2).length); // tulostaa 5, koska alkuperäinen lista ei muutu //Prints the length of the members array after removing a member with id 2. It should show 5, indicating that the original list has not changed.

// console.log(markAsPaid(members, 2)[1].paid, members[1].paid); // tulostaa true false, koska alkuperäinen lista ei muutu

// console.log(filterBy(members, " OULU ").length); // tulostaa 2, koska Oulussa on 2 jäsentä

// console.log(stats(members)); // tulostaa { count: 6, paidMembers: 3, unpaidMembers: 3, averageAge: 18.7, byCity: { Oulu: 2, Kemi: 1, Rovaniemi: 1, Tornio: 1, Kemijärvi: 1 } }