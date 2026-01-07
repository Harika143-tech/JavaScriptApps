const demoArray = [10,20,30,"forty",50];
console.log(demoArray);
//literal syntax
const tNames = ["samsung", "LG", "Sony", "Panasonic"];
console.log(tNames);
//object syntax
let prices = new Array(2000, 3000, 4000, 2000);
console.log(prices);
//To get values
console.log(tNames[3]);
for (const element of prices) {
    console.log(element);
}
//for each method//call back function
let products = tNames.forEach((values)=>
    {
        console.log(values);
    })
//to Add push,unshift,splice methods
tNames.push("realme");
console.log(tNames);
tNames.unshift("poco");
console.log(tNames);
tNames.splice(2,0,"oneplus","moto");
console.log(tNames);
//to remove pop,shift,splice methods
//pop method
tNames.pop();
console.log(tNames);
//shift method
tNames.shift();
console.log(tNames);
//splice method
tNames.splice(5,1);
console.log(tNames);
//delete
delete tNames[1];
console.log(tNames);
//sort method

console.log(tNames.sort());
console.log(prices.sort());
//reverse
console.log(tNames.reverse());
console.log(prices.reverse());
//update
tNames[2] = "Moto pro";
console.log(tNames);
//concat
let pNames = ["dell","hp"];
console.log(pNames.concat(tNames));
//spread operator
let productNames = [...tNames,...pNames];
console.log(productNames);
//array advanced methods
//reduce is a method
let sum = prices.reduce((tot, val) => {
    return tot + val;
})
console.log(sum);
//map method
let offerPrices = prices.map((val) => {
    return val + 500;
})
console.log(offerPrices);


