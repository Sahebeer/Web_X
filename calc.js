"use strict";
let a = parseFloat(prompt("Enter First Number: "));
let b = parseFloat(prompt("Enter Second Number: "));
let op = prompt("Enter operator (+, -, *, /): ");
switch (op) {
    case "+":
        console.log("Addition: ", a + b);
        break;
    case "-":
        console.log("Subtraction: ", a - b);
        break;
    case "*":
        console.log("Multiplication: ", a * b);
        break;
    case "/":
        console.log("Division: ", a / b);
        break;
    default:
        console.log("Invalid operator");
}
