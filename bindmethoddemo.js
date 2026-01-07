//bind method
const movieInfo = {
    heroname:"vijay",
    villianname:"Devadas shetty",
    moviedetails: function(){
        return this.heroname + " " + this.villianname;
    }
}
const bahubali = {
    heroname:"prabhas",
    villianname:"Rana"
}

const movieresult = movieInfo.moviedetails.bind(bahubali);
console.log(movieresult());