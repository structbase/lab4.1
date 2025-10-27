//    Task 1: Flexible String Manipulation with Functions

// function formatFullName(firstName, lastName) {
//     if (!firstName || !lastName) {
//         return "Invalid name input.";
//     }

//     firstName = firstName[0].toUpperCase() + firstName.slice(1).toLowerCase();
//     lastName = lastName[0].toUpperCase() + lastName.slice(1).toLowerCase();

//     return `${lastName}, ${firstName}`;
// }

// console.log(formatFullName("John", "Doe"));
// console.log(formatFullName("ALICE", "smith"));
// console.log(formatFullName("", "Brown"));  // special case

//    Task 2:  Mathematical Operations with Multiple Parameters

// function calculateTotalCost(price, quantity, taxRate) {
//     if (
//         typeof price !== "number" ||
//         typeof quantity !== "number" ||
//         typeof taxRate !== "number"
//     ) {
//         return "Invalid input.";
//     }

//     let totalCost = price * quantity * (1 + taxRate);
//     return totalCost;
// }

// console.log(calculateTotalCost(1, 5, 0.6));
// console.log(calculateTotalCost(10, 3, 0.07));
// console.log(calculateTotalCost("5", 2, 0.1)); // special case

//    Task 3:  Functions with Conditional Logic

// function checkEligibility(age, isEmployed) {
//     if (age <= 18) {
//         return "You are not eligible.";
//     } else if (age > 18 && isEmployed === false) {
//         return "You are conditionally eligible.";
//     } else if (age > 18 && isEmployed === true) {
//         return "You are eligible.";
//     }
// }

// console.log(checkEligibility(21, true))
// console.log(checkEligibility(21, false))
// console.log(checkEligibility(16, true)) // special case

//    Task 4:  Refactoring for Reusability

function calculateTotalCost(price, quantity, taxRate, discount = 0) {
    if (
        typeof price !== "number" ||
        typeof quantity !== "number" ||
        typeof taxRate !== "number" ||
        typeof discount !== "number"
    ) {
        return "Invalid input.";
    }

    let subtotal = price * quantity * (1 - discount); // pre-tax total with or without discount
    let totalCost = subtotal * (1 + taxRate); // final adjusted total tax
    return totalCost.toFixed(2); 
}

// Examples
console.log(calculateTotalCost(10, 5, 0.2, 0.1)); 
console.log(calculateTotalCost(1, 5, 0.2, 0.2));  
console.log(calculateTotalCost(10, 5, 0.2)); // special case


