// PRIMITIVE TYPES
// String
let name = "John Doe"; // Textual data (enclosed in quotes or backticks)
// Number
let age = 45; // Numeric data (integers and floating-point numbers)
// Boolean
let isStudent = false; // true or false values
// Undefined
let address; // Variable declared but not assigned a value
// Null
let phoneNumber = null; // Represents the intentional absence of any object value (You are telling JS that this thing is empty)
// BigInt
let bigNumber = 9007199254741991n; // For integers larger than 2^53 - 1 (For very large numbers beyond the normal Number limit)

//SYMBOL
let uniqueId = Symbol("id"); // Used to create unique identifiers for object properties

// NON PRIMITIVE TYPE
// Array
let scores = [32, 2, 4, 5, "this is a string", true, null]; // Ordered collection of values (can hold multiple data types)
// Object
let person = {
    firstName: "James",
    lastName: "Smith",
    age: 30,
    isEmployed: true,
    hobbies: ["reading", "traveling", "swimming"]
}
let myName = 65.2;
let result = typeof myName;
console.log(result);
