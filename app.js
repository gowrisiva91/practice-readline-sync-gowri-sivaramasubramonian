const readline = require("readline-sync");

let name = readline.question("What is your name? ");
console.log("Hello " + name + "!");

let q1 = readline.questionInt("What is your age? ");
let q2 = readline.question("What is your fav colour? ");
let q3 = readline.questionInt("Enter a number: ");
let q4 = readline.questionInt("Enter the second number: ");
let q5 = readline.questionFloat("Enter 3rd number in decimal: ");

console.log("Your answers:");
console.log(q1);
console.log(q2);

let sum = q3 + q4 + q5;
console.log("The sum is " + sum);
