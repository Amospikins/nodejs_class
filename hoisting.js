// behaviour of variable and function hoisting in JavaScript
// Hoisting is a JavaScript mechanism where variables and function declarations are moved to the top of their containing scope during the compilation phase before the code is executed.
// var , let and const

// var hoisting
// var hoistedVar;
// console.log(hoistedVar);
// hoistedVar = "I am a hoisted variable declared with var";
// initialize the variable with undefined

// let and const hoisting
// console.log(hoistedLet); // ReferenceError: Cannot access 'hoistedLet' before initialization
// let hoistedLet = "I am a hoisted variable declared with let";
// hwne using let and const and you use a variable before declaring it, it results in a ReferenceError due to the temporal dead zone (TDZ).

// function hoisting



hoistedFunction();

function hoistedFunction() {
    console.log("I am a hoisted function");
}






