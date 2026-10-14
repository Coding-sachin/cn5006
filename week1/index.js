// Exercise 1
const num1 = 5;
const num2 = 3;
const sum = num1 + num2;
console.log(`The sum of ${num1} and ${num2} is: ${sum}`);

// Interactive input example
const prompt = require("prompt-sync")();

console.log("starting");
const name = prompt("Enter your name: ");
console.log(`Hello, ${name}!`);

const number = parseInt(prompt("Enter a number: "), 10);

if (Number.isNaN(number)) {
  console.log("Please enter a valid number.");
} else if (number > 0) {
  console.log("The number is positive");
} else if (number === 0) {
  console.log("The number is zero");
} else {
  console.log("The number is negative");
}