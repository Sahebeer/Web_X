// Normal function
function add(a:number,b:number):number {
    return a+b;

}
// Arrow function
let sub = (a:number,b:number):number=> a-b;

// Optional parameter
function msg(name?:string, age?:number){
    console.log(name || "Guest");
    console.log(age);
}

// Default parameter
function mul(a:number,b:number=2){
    console.log(a*b);
}


// Rest parameter
function sum(...n:number[]){
    console.log(n.reduce((a,b)=>a*b));
}
add(2,3);
sub(5,2);
msg("",20);
mul(5);
sum(1,2,3,4,5,6);