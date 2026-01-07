// async awaitdemo
const movieresult = () => {
return new Promise((resolve,reject)=>{
    let rating = 3.5;
    if(rating > 4){
        resolve("Good movie");
    }
    else{
        reject("Waste of time");
    }
});
};
//calling promise with async await methods
const result = async() => {
    try {
         const res =await movieresult();
         console.log(res);
    }
    catch (error) {
        console.log(error);
    }
};
result();