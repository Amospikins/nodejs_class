const prompt = require('prompt-sync')();

// Array na container wey dey store multiple values inside one variable. E fit hold different data types like numbers, strings, booleans, null, undefined, and even other arrays or objects. Arrays dey ordered collection of values, meaning say each value get one specific position (index) wey e dey start from 0. You fit access or modify the values inside an array using their index. Arrays dey useful for storing and managing lists of data in JavaScript.

// Creating an array

// let student = ["Tunde", 20, true, 3.2, [2, 3, 4,], "Ada", "Emeka", "Sade"];
// let numbers = new Array(1, 2, 3, 4, 5);
// let numbers2 = [1, 2, 3, 4, 5];

// Array Index: 0
// console.log(student[1]); // Output: Tunde

// changing the value of an array
// student[0] = "James";
// console.log(student);

// differences between scripting languages and actual programming languages

// Array length:

// console.log(student.length); // Output: 8

// ARRAY METHODS
// push() - Adds one or more elements to the end of an array and returns the new length of the array.
// let students = ["Tunde", "Ada", "Emeka", "Sade"];
// students.push("Chinedu", "Ngozi");
// console.log(students);

// unshift() - Adds one or more elements to the beginning of an array and returns the new length of the array.
// let students = ["Tunde", "Ada", "Emeka", "Sade"];
// students.unshift("Chinedu", "Ngozi");
// console.log(students);

// pop() - Removes the last element from an array and returns that element. This method changes the length of the array.
// let students = ["Tunde", "Ada", "Emeka", "Sade"];
// students.pop();
// console.log(students);

// shift() - Removes the first element from an array and returns that removed element. This method changes the length of the array.
// let students = ["Tunde", "Ada", "Emeka", "Sade"];
// students.shift();
// console.log(students);

// slice() - Returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included). The original array will not be modified.
// copy part of an array
// let students = ["Tunde", "Ada", "Emeka", "Sade"];
// // students.slice(1, 3); // Output: ["Ada", "Emeka"]
// let newStudents = students.slice(1, 3); // Output: ["Ada", "Emeka"]
// // console.log(newStudents); // Output: ["Ada", "Emeka"]

// console.log(newStudents); // Output: ["Tunde", "Ada", "Emeka", "Sade"]

// splice() - Changes the contents of an array by removing or replacing existing elements and/or adding new elements in place. This method modifies the original array and returns an array containing the deleted elements.
// let students = ["Tunde", "Ada", "Emeka", "Sade"];
// // splice(start, deleteCount, item1, item2, ...)
// students.splice(1, 2, "Chinedu", "Ngozi");
// console.log(students); // Output: ["Tunde", "Chinedu", "Ngozi", "Sade"]

// reverse() - Reverses the order of the elements in an array in place. The first array element becomes the last, and the last array element becomes the first.
// let students = ["Tunde", "Ada", "Emeka", "Sade"];
// students.reverse();
// console.log(students); // Output: ["Sade", "Emeka", "Ada", "Tunde"]

// join() - Joins all elements of an array into a string and returns this string. You can specify a separator to separate the elements in the resulting string. If no separator is provided, the elements will be separated by commas.
// let students = ["Tunde", "Ada", "Emeka", "Sade"];
// let studentString = students.join(", ");
// console.log(studentString); // Output: "Tunde, Ada, Emeka, Sade"

// includes() - Determines whether an array includes a certain value among its entries, returning true or false as appropriate.
// let students = ["Tunde", "Ada", "Emeka", "Sade"];
// console.log(students.includes("Ada")); // Output: true
// console.log(students.includes("Chinedu")); // Output: false

// let myTasks = ["Buy groceries", "Clean the house", "Pay bills", "Finish project"];
// const userValue = prompt("Enter a task:");
// if (myTasks.includes(userValue.trim())) {
//     console.log("Task already exists in the list.");
//     return;
// }
// myTasks.push(userValue.trim());
// console.log(myTasks);
