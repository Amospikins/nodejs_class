
// Scope in JavaScript
// Determine the accessibility or visibility of variables and functions in different parts of your code.
// Three main types of scope in javascript: Global Scope, Local Scope (Function Scope), Block Scope

// Global Scope
let globalVar = "I am a global variable";

if (true) {
    console.log(globalVar); // Accessible here
}

function testGlobalScope() {
    console.log(globalVar); // Accessible here too
}


// Function Scope (Local Scope)
function localScopeExample() {
    let localVar = "I am a local variable";
    console.log(localVar); // Accessible here
}

localVar; // Uncaught ReferenceError: localVar is not defined

// Block Scope
// let and const
// variables declared or created or instantiated inside a block { } using let or const are not accessible from outside the block. ES6 feature

if (true) {
    let blockVar = "I am a block-scoped variable";

}
blockVar; // Uncaught ReferenceError: blockVar is not defined

