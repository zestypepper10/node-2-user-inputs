/* 

Your task: Make a dog age calculator with Node.js!

Follow the instructions in the README.md file in this repo.

Run this file with the node command:
node dogAgeCalculator.js

*/

/*
PSEUDOCODE
Create Variables for Dog Name and Dog Age
Create an errorr message IF there is missing input 
    - different messages for the different missing inputs (respective to the missing input)
Create an IF THEN/ELSE STATEMENT to calculate the dog age in human years
Create and Output cosnole.log message

*/

//created variables to work with the user input for dig name and numerical dog age(human) input from user
const dogName = process.argv[2];
const dogAgeHuman = Number(process.argv[3]);


//error handling - console log the error message for having dog's name missing and keep doing so (given return) until the name is inputed 
if (!dogName) {
  console.log("Please enter your dog's name.");
  return
}
//error handling - console log the error message for dog age (human version) and keep doing so (given return) until the age is inputed 
if (!dogAgeHuman) {
  console.log("Please enter your dog's age.");
  return
}
 //IF YOU DON'T have those above these DON'T RUN the next part

 //declaring a variable for dog age in Dog YEARS
let dogAgeDog;
//conditional statement stating that if the dog age in human years is 1 then make it equivalent to 15 in dog years, 24 dog years for a 2 year onld dog and then ru the age through the formula for 3+ year old dog.
if (dogAgeHuman === 1) {
  dogAgeDog = 15;
} else if (dogAgeHuman === 2) {
  dogAgeDog = 24;
} else {
  dogAgeDog = 24 + (dogAgeHuman - 2) * 5;
}
//console log the message with the below variables 
console.log (`Your dog, ${dogName}, is ${dogAgeHuman} years old, but that's ${dogAgeDog} years old in dog years!`);