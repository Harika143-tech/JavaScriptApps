//Functions in js
function showMessage() {
    console.log("Welcome to js functions");
}
showMessage();
//function with parameters
//sum numbers
function sumNumbers(a, b) {
    let sum = a + b;
    console.log("Sum is: " + sum);
}
sumNumbers(10,20);
//function with return value
function multiplyNumbers(x, y) {
    return x * y;
}
let result = multiplyNumbers(5, 4);
console.log("Multiplication result is: " + result);
//new function syntax in ES6
//Arrow functions
const arrowDemo = () => {
    console.log("This is an arrow function Demo");
}; 
arrowDemo();
//arrow function with parameters
const addNums = (a, b) => {
    console.log("Addition is: " + (a + b));
};
addNums(15, 25);
// in a simple way
const addNums1 = (a, b) => a + b;
console.log(addNums1(15, 5));
//arrow function with return value
const mulnums1 = (a, b) => a * b;
let res = mulnums1(6, 4);
//functions with return type
console.log("Multiplication is: " + res);{
    return n * n;
};

    
