// a function a bigger version of variables: a function is a resuable block of code that we can call anytime
// // Normal function
// function add() {
//     let a = 30;
//     let b = 40;
//     console.log(a + b)
// }


// functions with parameters: Arguments

// function add(a, b) {
//     console.log(a + b);
// }

// add(20, 50);

// return output (return value)
// function add(a, b, c) {
//     a + b + c
// }

// add(2, 30, 40)


// function name(fullname) {

// }

// function greeting() {


// }

// let text = "James";

// text.toUpperCase()




// function expression

// const add = function () {
//     console.log(2 + 3);
// }


// function add() {
//     console.log(2 + 3);
// }

// add()

// Arrow function
// const add = () => {
//     console.log(1 + 2);
// }

// function add(a, b) {
//     return a + b;
// }

// const add = (a, b) => {
//     return a + b;
// }

// const add = (a, b) => a + b;

// if (2 > 1) {
//     return "Yes";
// }

// if (2 > 1) return "Yes";


// Default parameters
// function yourName(name = "Sanmi Amos") {
//     console.log(name)
// }

// yourName("jkhsjklfkslf sdfjikadsfhkljsadh")

// ID-5487312547812 
// let randomN = Math.random();
// console.log(randomN)

function generateStaffId(prefix = "ID", n = Math.random()) {
    console.log(`${prefix}-${n}`);
}

generateStaffId("VAL-MERO", n = Math.random());