let result = 5 + 5 + "5";
console.log(result);
console.log(typeof result);

let email = "karpenkoivanb@gmail.com";
let has = email.includes("@");
let emailLength = email.length;
console.log("Email have @: ", has);
console.log("Number of symboks in email: ", emailLength);

let word1 = "My";
let word2 = "name";
let word3 = "is";
let fullName = word1 + " " + word2 + " " + word3 + " " + "Victor";
console.log(fullName);

let userName = prompt("Your name is: ");
let payment = prompt("Your payment is: ");
alert(`thank you, ${userName}! Your payment is ${payment}`)