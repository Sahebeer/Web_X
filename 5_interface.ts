

interface Student {
    name: string
    age: number
}

function printStudent(stu: Student): void {
    console.log("student", stu.name, "\n" + "age", stu.age);
}

let s: Student = {
    name: "Sunny",
    age: 21
}

printStudent(s)