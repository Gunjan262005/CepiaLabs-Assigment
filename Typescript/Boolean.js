// Boolean — Questions
// 1. Create a boolean variable isLoggedIn, toggle its value, and print both values.
var isLoggedIn = false;
console.log("Before toggle:", isLoggedIn);
isLoggedIn = !isLoggedIn; // toggle
console.log("After toggle:", isLoggedIn);
// 2. Given an age variable, check if the user is an adult (age >= 18).
var age = 20;
if (age >= 18) {
    console.log("User is an Adult");
}
else {
    console.log("User is NOT an Adult");
}
// 3. Given a password string, check if it is strong (length > 8).
var password = "myStrongPassword";
if (password.length > 8) {
    console.log("Password is Strong");
}
else {
    console.log("Password is Weak");
}
