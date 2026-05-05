
class Animal {
    eat(): void {
        console.log("animal eats")
    }

}

class Mammals extends Animal {
    walk(): void {
        console.log("Mammals Walk")
    }
}

class Dog extends Mammals {
    bark(): void {
        console.log("Dog Barks")
    }
}

class Bird extends Animal {
    fly(): void {
        console.log("Birds Fly")
    }
}


let m = new Mammals
console.log("Single Inheritance");
m.eat();
m.walk();

let d = new Dog
console.log("multi level inheritance");
d.bark();
d.eat();
d.walk();


let b = new Bird
console.log("hierarchical")
b.eat();
b.fly();
