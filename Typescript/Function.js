// Function — Questions
// 1. Create a function that takes two numbers and returns their sum.
function addNumbers(a, b) {
    return a + b;
}
console.log("Sum =", addNumbers(10, 20));
// 2. Create a function that returns a person’s full name.
function getFullName(firstName, lastName) {
    return "".concat(firstName, " ").concat(lastName);
}
console.log("Full Name =", getFullName("Gunjan", "Jain"));
// 3. Create a function that finds the largest number in an array.
function findLargestNumber(arr) {
    return Math.max.apply(Math, arr);
}
console.log("Largest Number =", findLargestNumber([10, 45, 3, 99, 22]));
