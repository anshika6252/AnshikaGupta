// Array of Student Objects
const students = [
    { id: 201, name: "Arjun", marks: 85, course: "Java" },
    { id: 202, name: "Sneha", marks: 92, course: "Python" },
    { id: 203, name: "Kunal", marks: 70, course: "Web" },
    { id: 204, name: "Megha", marks: 78, course: "Java" },
    { id: 205, name: "Ishita", marks: 88, course: "Python" }
];

console.log("Original Student Data:");
console.log(students);


// Task 1 - Add a Student (push)

students.push({
    id: 206,
    name: "Ritika",
    marks: 91,
    course: "Web"
});

console.log("Task 1");
console.log(students);


// Task 2 - Remove Last Student (pop)

let removedStudent = students.pop();

console.log("Task 2");
console.log(removedStudent);


// Task 3 - Add Student at Beginning (unshift)

students.unshift({
    id: 200,
    name: "Vikas",
    marks: 80,
    course: "Java"
});

console.log("Task 3");
console.log(students);


// Task 4 - Remove First Student (shift)

let removedFirstStudent = students.shift();

console.log("Task 4");
console.log(removedFirstStudent);


// Task 5 - Replace Kunal with Rahul (splice)

let index = students.findIndex(student => student.id === 203);

students.splice(index, 1, {
    id: 207,
    name: "Rahul",
    marks: 82,
    course: "Python"
});

console.log("Task 5");
console.log(students);


// Task 6 - Create New Array with First Three Students (slice)

let firstThreeStudents = students.slice(0, 3);

console.log("Task 6");
console.log(firstThreeStudents);


// Task 7 - for...of Loop

console.log("Task 7");

for (let student of students) {
    console.log(`${student.name} - ${student.course} - ${student.marks}`);
}


// Task 8 - forEach()

console.log("Task 8");

students.forEach(student => {
    console.log(student.name);
});


// Task 9 - map()

let studentNames = students.map(student => student.name);

console.log("Task 9");
console.log(studentNames);


// Task 10 - filter()

let topperStudents = students.filter(student => student.marks >= 80);

console.log("Task 10");
console.log(topperStudents);


// Task 11 - reduce()

let totalMarks = students.reduce((sum, student) => {
    return sum + student.marks;
}, 0);

let averageMarks = totalMarks / students.length;

console.log("Task 11");
console.log("Total Marks =", totalMarks);
console.log("Average Marks =", averageMarks);


// Task 12 - sort()

let ascending = [...students];

ascending.sort((a, b) => a.marks - b.marks);

console.log("Ascending Order");

ascending.forEach(student => {
    console.log(student.name + " - " + student.marks);
});

let descending = [...students];

descending.sort((a, b) => b.marks - a.marks);

console.log("Descending Order");

descending.forEach(student => {
    console.log(student.name + " - " + student.marks);
});


// Summary

console.log("Summary");

console.log("push()    -> Adds an element at the end.");
console.log("pop()     -> Removes the last element.");
console.log("unshift() -> Adds an element at the beginning.");
console.log("shift()   -> Removes the first element.");
console.log("splice()  -> Removes or replaces elements.");
console.log("slice()   -> Creates a new array.");
console.log("for...of  -> Iterates through every object.");
console.log("forEach() -> Visits every element.");
console.log("map()     -> Creates a new transformed array.");
console.log("filter()  -> Returns elements matching a condition.");
console.log("reduce()  -> Converts the array into one value.");
console.log("sort()    -> Sorts the array.");