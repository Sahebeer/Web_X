"use strict";
class Animal {
    eat() {
        console.log("animal eats");
    }
}
class Mammals extends Animal {
    walk() {
        console.log("Mammals Walk");
    }
}
class Dog extends Mammals {
    bark() {
        console.log("Dog Barks");
    }
}
class Bird extends Animal {
    fly() {
        console.log("Birds Fly");
    }
}
let m = new Mammals;
console.log("Single Inheritance");
m.eat();
m.walk();
let d = new Dog;
console.log("multi level inheritance");
d.bark();
d.eat();
d.walk();
let b = new Bird;
console.log("hierarchical");
b.eat();
b.fly();
