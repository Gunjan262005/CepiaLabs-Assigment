// Function — Questions

// 1. Create a function that takes two numbers and returns their sum.
function addNumbers(a: number, b: number): number {
    return a + b;
}
console.log("Sum =", addNumbers(10, 20));

// 2. Create a function that returns a person’s full name.
function getFullName(firstName: string, lastName: string): string {
    return `${firstName} ${lastName}`;
}
console.log("Full Name =", getFullName("Gunjan", "Jain"));

// 3. Create a function that finds the largest number in an array.
function findLargestNumber(arr: number[]): number {
    return Math.max(...arr);
}
console.log("Largest Number =", findLargestNumber([10, 45, 3, 99, 22]));
