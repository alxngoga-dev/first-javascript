
let students = ["Alex", "John", "Sarah", "Grace"];


console.log("First student:", students[0]);

console.log("Last student:", students[students.length - 1]);

students.push("David");
console.log("After push:", students);

students.pop();
console.log("After pop:", students);

console.log("All students:");
for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}

let school = {
    name: "Green Hills Academy",
    location: "Kigali",
    numberOfStudents: 500
};

console.log("School Name:", school.name);

console.log("School Location:", school.location);

school.email = "info@greenhills.com";

school.numberOfStudents = 650;

console.log("Updated School Object:", school);

function greet(name) {
    console.log("Hello " + name + "!");
}


greet("Alex");

function addNumbers(num1, num2) {
    return num1 + num2;
}

let result = addNumbers(10, 20);

console.log("Sum:", result);

