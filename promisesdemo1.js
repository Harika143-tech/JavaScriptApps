//randomly generated method
const bubbleScore = new Promise((resolve, reject) => {
    let number =  Math.floor(Math.random() * 10);
    if(number>5){
        resolve("High score");
    }
    else{
        reject("Low score")
    }
});
//to call promise
bubbleScore.then((result) =>{
    console.log(result);

}).catch((result) => {
    console.log(result);
});