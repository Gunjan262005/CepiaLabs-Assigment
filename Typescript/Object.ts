// Object — Questions

// 1. Create a user object with fields: name, age, isActive.
let user: { 
    name: string; 
    age: number; 
    isActive: boolean; 
    email?: string 
} = {
    name: "Gunjan",
    age: 21,
    isActive: true
};

console.log("User Object:", user);

// 2. Create a product object and print the product’s price.
let product = {
    id: 101,
    name: "Laptop",
    price: 45000
};

console.log("Product Price:", product.price);

// 3. Add a new field (e.g., email) to an existing object.
user.email = "gunjan@example.com";

console.log("Updated User Object:", user);
