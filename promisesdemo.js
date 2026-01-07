//promises demo//Es6
const movieRating = new Promise((resolve,reject)=>{
    let rating = 3;
    if(rating > 4){
        resolve("Good movie");
    }
    else{
        reject("Waste of time");
    }
});
// to call promise or execute the promise
movieRating.then((result) => {
    console.log(result);

})
.catch((result) => {
    console.log(result);
});
