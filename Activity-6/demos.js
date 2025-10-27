// demos.js

// Function Declaration
function greet(name) {
  console.log("Hello, " + name + "!");
}
greet("Student");

// Function Expression
const add = function(a, b) {
  return a + b;
};
console.log("Sum:", add(5, 3));

// Arrow Function
const multiply = (a, b) => a * b;
console.log("Product:", multiply(4, 2));

// Local vs Global Scope
let globalVar = "I am global";
function scopeExample() {
  let localVar = "I am local";
  console.log(globalVar); // Accessible
  console.log(localVar);  // Accessible
}
scopeExample();
// console.log(localVar); // Error if uncommented
