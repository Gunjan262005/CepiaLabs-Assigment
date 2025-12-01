// Array — Questions

// 1. Create an array of strings and print each item.
let fruits: string[] = ["Apple", "Banana", "Mango"];
console.log("Fruits List:");
fruits.forEach(item => console.log(item));

// 2. Add a new fruit to the array and print the updated array.
fruits.push("Orange");
console.log("Updated Fruits Array:", fruits);

// 3. Create an array of numbers and find the maximum number.
let numbers: number[] = [12, 45, 7, 89, 32];
let maxNumber = Math.max(...numbers);
console.log("Maximum Number =", maxNumber);
