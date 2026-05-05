class Test {
    public a = 1;
    private b =2;
    protected c = 3;

    show(): void {
        console.log("Inside Parent Class: ", this.a, this.b, this.c);
    }
}

class Child extends Test {
    show(): void {
        console.log("Inside child class:");
        console.log(this.a); // public - allowed
        console.log(this.c); // protected - allowed
        //console.log(this.b); // private - not allowed
    }
}

let obj = new Test();
obj.show();

console.log("Outside class:");
console.log(obj.a); // public - allowed
// console.log(obj.b); // private - not allowed
// console.log(obj.c); // protected - not allowed

let child = new Child();
child.show();
console.log(child.a); // public - allowed