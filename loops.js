//loops in js
//for loop
//for (let i = 1; i <= 5; i++) {
//  console.log("For Loop iteration: " + i);
//}
//while loop
//let j = 1;
//while (j <= 5) {
// console.log("J value is: " + j);
 //j++;
//}
//do while loop
//let k = 1;
//do {
// console.log("K value is: " + k);
// k++;
//} while (k <= 5);
//loops in advanced js(ES-6)
//for-in and for-of
//these loops are used to get data from iterables
//let productNames = ["redmi", "LG", "samsung", "realme"];
//for (let names of productNames) {
//    console.log( names);
//}
//array for-of
//object for-in
//let empinfo = {
//    eid: 1001,
//    ename: "Sai",
//    esal: 60000,
//};
//for(let info in empinfo){
//    console.log(empinfo[info]);
//}
//let vignancollege = {
//    cname: "Vignan",
//    location: "Guntur",
    //courses: ["CSE", "ECE", "MECH", "CIVIL"],
//};
//for (let info in vignancollege) {
//    console.log(vignancollege[info]);
}
//let college = "Vignan";
//for (let char of college) {
//   console.log(char);
//}
//rest prameter
const printvalues = (a,b,...c) => 
    {
    console.log(a);
    console.log(b);
    console.log(c);
}
printvalues(10,20,30,40,50);
// default parameter
const addNums = (a=20,b) => {
    console.log(a+b);
}
addNums(10);