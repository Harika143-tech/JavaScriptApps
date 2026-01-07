//objects in js
const movieInfo = {
    moviename: "Akanda2",
    heroname: "Bhalayya",
    directorname: "Boyapati"
}
//how to get
console.log(movieInfo.directorname);
console.log(movieInfo["heroname"]);
for (let info in movieInfo) {
    console.log(movieInfo[info]);
}
//es6 +new features
//object.keys
Object.keys(movieInfo).forEach((key) => {
    console.log(key);

});
//to get only values
Object.values(movieInfo).forEach((val) => {
    console.log(val);
});
//to get both key and values
Object.entries(movieInfo).forEach((entry) => {
    console.log(entry[0]+" "+entry[1]);
});
//for of 
for (let [info,infovalue] of Object.entries(movieInfo)) {
    console.log(info+" "+infovalue);
}
//nested objects
const myObj = {
    name: "John",
    age: 30,
    cars: [
      {name:"Ford", models:["Fiesta", "Focus", "Mustang"]},
      {name:"BMW", models:["320", "X3", "X5"]},
      {name:"Fiat", models:["500", "Panda"]}
    ]
  };
  console.log(myObj.cars[0].models);
  //cart object
  const placeOrdered = {
    products:[
        {pid:1001,pnames:"drone",price:10000},
        {pid:2345,pnames:"AC",price:50000},
    ],
    shippingAddress:{
        areas:"vadlamudi",
        street:"vignan",
        pincode:522213
    },
    userinfo:{
        uid:1001,
        uname:"harika"
    },
  };
  console.log(placeOrdered.userinfo.uname);