// datatypes conversion: type conversion and coercion
// Type casting is the process of converting a value from one data type to another.
// two ways: implicity (TYPE COERSION) and explicity (TYPE CASTING)

// implicit: the conversion is done automatically by javascript

// console.log("5" + 10); // "510" (number 10 is coerced to string "10")
// console.log("5" - 2); // 3 (string "5" is coerced to number 5
// true + 1; // 2 (boolean true is coerced to number 1)

// primitive types: string, number, boolean, null, undefined, bigint, symbol
// ToPrimitve Rules
// 1. If an object has a valueOf() method that returns a primitive value, use that value.
// 2. If the valueOf() method does not return a primitive value, use the toString() method to get a primitive value.
// 3. If neither method returns a primitive value, throw a TypeError.

// Rule of the plus operator (+)
// If either operand is a string, the other operand is converted to a string and concatenation is performed.
// If both operands are numbers, addition is performed.

// The numeric context Rule
// If an operator expects a number (like -, *, /, %), both operands are converted to numbers.
// true, false




// Explicit: the conversion is done manually by the developer
// let strNumber = "123.45";
// let convertedNumber = Number(strNumber); // Converts string to number
// let convertedtoStr = convertedNumber.toString(); // Converts number back to string

// console.log(typeof convertedNumber); // "number"

// // Using parseInt and parseFloat
// // String() or .toString() to convert to string
// // Boolean()
// Euqality Shegeh
// Loose Equality (==)

// x == y // true if x and y are equal after type coercion

// // Strict Equality (===)

// x === y // true if x and y are equal in both value and type

// x = 5; // number
// y = "5"; // number

// x = 5; // number
// y = "5"; // string
// if (x === y) {
//     console.log("Loose Equality: x and y are equal");
// }