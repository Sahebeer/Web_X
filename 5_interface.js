"use strict";
function printStudent(stu) {
    console.log("student", stu.name, "\n" + "age", stu.age);
}
let s = {
    name: "Sunny",
    age: 21
};
printStudent(s);
