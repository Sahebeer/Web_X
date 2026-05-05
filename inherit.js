"use strict";
class Animal {
    eat() {
        console.log("Animals eat");
    }
}
class Mammal extends Animal {
    walk() {
        console.log("Mammals walk");
    }
}
class Dog extends Mammal {
    bark() {
        console.log("Dog barks");
    }
}
class Bird extends Animal {
    fly() {
        console.log("Bird flies");
    }
}
let m = new Mammal();
console.log("Single Inheritance:");
m.eat();
m.walk();
let d = new Dog();
console.log("Multilevel Inheritance:");
d.eat();
d.walk();
d.bark();
let b = new Bird();
console.log("Hierarchical Inheritance:");
b.eat();
b.fly();
