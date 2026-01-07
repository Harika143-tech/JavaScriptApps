//promiseschaining
const bookTicket = () => {
    return new Promise((resolve , reject)=>{
        resolve ("ticket booked");
    });
};

const getPopcorn = (msg) => {
    return new Promise((resolve, reject) => {
        resolve(msg + "popcorn obtained");
    });

};

const getCoke = (msg) => {
    return new Promise((resolve, reject) => {
        resolve(msg + "ready with chilled coke");
    });
};
//To execute
bookTicket().then((result) => {
    return getPopcorn(result);

}).then((result) => {
    return getCoke(result);
}).then((result) => {
    console.log("Wanna to go movie ??" + result);
}).catch((error) => {
    console.log(error);
});
