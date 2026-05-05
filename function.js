"use strict";
// Normal function
function add(a, b) {
    return a + b;
}
// Arrow function
let sub = (a, b) => a - b;
// Optional parameter
function msg(name, age) {
    console.log(name || "Guest");
    console.log(age);
}
// Default parameter
function mul(a, b = 2) {
    console.log(a * b);
}
// Rest parameter
function sum(...n) {
    console.log(n.reduce((a, b) => a * b));
}
add(2, 3);
sub(5, 2);
msg("", 20);
mul(5);
sum(1, 2, 3, 4, 5, 6);
