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


const dogName = process.argv[2];
const dogAgeHuman = Number(process.argv[3]);


//error handling
if (!dogName) {
  console.log("Please enter your dog's name.");
  return
}

if (!dogAgeHuman) {
  console.log("Please enter your dog's age.");
  return
}
 //IF YOU DON'T have these DON'T RUN

let dogAgeDog;

if (dogAgeHuman === 1) {
  dogAgeDog = 15;
} else if (dogAgeHuman === 2) {
  dogAgeDog = 24;
} else {
  dogAgeDog = 24 + (dogAgeHuman - 2) * 5;
}

console.log (`Your dog, ${dogName}, is ${dogAgeHuman} years old, but that's ${dogAgeDog} years old in dog years!`);