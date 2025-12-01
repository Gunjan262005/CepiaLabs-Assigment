// Array — Questions
// 1. Create an array of strings and print each item.
var fruits = ["Apple", "Banana", "Mango"];
console.log("Fruits List:");
fruits.forEach(function (item) { return console.log(item); });
// 2. Add a new fruit to the array and print the updated array.
fruits.push("Orange");
console.log("Updated Fruits Array:", fruits);
// 3. Create an array of numbers and find the maximum number.
var numbers = [12, 45, 7, 89, 32];
var maxNumber = Math.max.apply(Math, numbers);
console.log("Maximum Number =", maxNumber);
