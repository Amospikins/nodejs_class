// if statement
// switch case statement

// if, if else, if else if.


// let age = 16;

// if (age >= 18) {
//     console.log("You are a minor");
// }else {
//     console.log("You are an adult");
// }

// Multiple conditions

// let score = 10;

// if (score >= 90) {
//     console.log("Grade A");
// } else if (score >= 70) {
//     console.log("Grade B");
// } else if (score >= 50) {
//     console.log("Grade C");
// } else {
//     console.log("Grade F");
// }

// if a a given number is even or odd
// if remainder is === 0 and either it is float or integer 

// let anyNumber = 7;
// let remainder = anyNumber % 2;
// if (remainder === 0 && !Number.isInteger(remainder)) {
//     console.log(`${anyNumber} is an even number`);
// } else {
//     console.log(`${anyNumber} is an odd number`);
// }

// NESTED IF

// if(condition){
//     if(condition2){

//     }else{

//     }

// }else{

// }
// check age and nationality
// let age = 20;
// let country = "Nigeria";

// if (age >= 18) {
//     if (country === "Nigeria") {
//         console.log("You can vote in Nigeria");
//     } 
// } else {
//     console.log("You are too young to vote")
// }

// let isLoggedIn = true;
// let role = "editor";
// let action = "delete";

// if (isLoggedIn) {
//     console.log("User is logged");
//     if (role === "admin") {
//         console.log("Welcome, Admin - Full acces granted")
//     } else {
//         if (role === "editor") {
//             if (action === "edit") {
//                 console.log("editor can edit content");
//             } else if (action === "delete") {
//                 console.log("Editors cannot delete content");
//             } else {
//                 console.log("Invalid action for editor");
//             }
//         } else if (role === "viewer") {
//             if (action === "view") {
//                 console.log("viewer can only read content")
//             } else {
//                 console.log("Viewer has no permission for this action");
//             }
//         } else {
//             console.log("Unknown role");
//         }
//     }

// } else {
//     console.log("Please log in to continue");
// }


