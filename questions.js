// // 1. Greet the User
// let name = prompt("What is your name?");
// console.log(`Hello,${name}`);

// // 2. Simple Calculator
// let num1 = parseFloat(prompt("Enter first number:"));
// let num2 = parseFloat(prompt("Enter second number:"));

// console.log("Sum: " + (num1 + num2));
// console.log("Difference: " + (num1 - num2));
// console.log("Product: " + (num1 * num2));
// console.log("Quotient: " + (num1 / num2));



// // 3. Age Checker
// let age = parseInt(prompt("Enter your age:"));
// if (age < 18) {
//     console.log("You are a minor");
// } else if (age <= 60) {
//     console.log("You are an adult");
// } else {
//     console.log("You are a senior citizen");
// }

// // 4. Number Guessing Game
// let secret = 7;
// let guess = parseInt(prompt("Guess the number:"));
// if (guess < secret) {
//     console.log("Too low");
// } else if (guess > secret) {
//     console.log("Too high");
// } else {
//     console.log("Correct!");
// }



// // 5. Print 1 to 10
// for (let i = 1; i <= 10; i++) {
//     console.log(i);
// }

// // 6. Multiplication Table
// let tableNum = parseInt(prompt("Enter a number for table:"));
// for (let i = 1; i <= 10; i++) {
//     console.log(`${tableNum} x ${i} = ${tableNum * i}`);
// }

// // 7. Sum of Even Numbers from 1 to 100
// let sum = 0;
// for (let i = 2; i <= 100; i += 2) {
//     sum += i;
// }
// console.log(`Sum of even numbers from 1 to 100 is: ${sum}`);



// // 8. Shopping List
// let shoppingList = ["milk", "bread", "eggs", "butter", "cheese"];
// shoppingList.push("juice");
// console.log(shoppingList);
// shoppingList.pop();
// console.log(shoppingList);

// // 9. Reverse an Array
// let numbers = [1, 2, 3, 4, 5];
// console.log(numbers.reverse());

// // 10. Search in Array
// let colors = ["red", "blue", "green"];
// let inputColor = prompt("Enter a color:");
// if (colors.includes(inputColor.toLowerCase())) {
//     console.log("Color found!");
// } else {
//     console.log("Color not found.");
// }



// // 11. FizzBuzz
// for (let i = 1; i <= 30; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log("FizzBuzz");
//     } else if (i % 3 === 0) {
//         console.log("Fizz");
//     } else if (i % 5 === 0) {
//         console.log("Buzz");
//     } else {
//         console.log(i);
//     }
// }

// // 12. Palindrome Checker
// let word = prompt("Enter a word:");
// let reversed = word.split('').reverse().join('');
// if (word === reversed) {
//     console.log("It is a palindrome.");
// } else {
//     console.log("Not a palindrome.");
// }



// // 1. Quiz App
// let questions = [
//     "What is the capital of India?",
//     "2 + 2 = ?",
//     "Which language runs in a browser?",
//     "What is the result of 10/2?",
//     "Is Java and JavaScript same?"
// ];
// let options = [
//     ["Delhi", "Mumbai", "Kolkata"],
//     ["2", "4", "6"],
//     ["Python", "Java", "JavaScript"],
//     ["3", "5", "10"],
//     ["Yes", "No", "Sometimes"]
// ];
// let answers = [0, 1, 2, 1, 1]; // index of correct options
// let score = 0;

// for (let i = 0; i < questions.length; i++) {
//     let answer = prompt(`${questions[i]}\n0: ${options[i][0]}\n1: ${options[i][1]}\n2: ${options[i][2]}`);
//     if (parseInt(answer) === answers[i]) {
//         score++;
//     }
// }
// alert(`Your score: ${score}/5`);



// // 2. Number Guessing Game
// let target = Math.floor(Math.random() * 100) + 1;
// let attempts = 0;
// let userGuess;

// do {
//     userGuess = parseInt(prompt("Guess the number (1-100):"));
//     attempts++;
//     if (userGuess < target) {
//         console.log("Too low");
//     } else if (userGuess > target) {
//         console.log("Too high");
//     } else {
//         console.log(`Correct! You guessed it in ${attempts} attempt(s).`);
//     }
// } while (userGuess !== target);
