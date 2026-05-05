"use strict";
class A {
    show() { console.log("A"); }
}
// Single
class B extends A {
}
// Multilevel
class C extends B {
}
// Hierarchical
class D extends A {
}
class E extends A {
}
// Hybrid (via combination)
class F extends C {
}
let obj = new F();
obj.show();
