//this keyword
const empInfo = {
    firstname:"Harika",
    lastname: "Kota",
    empdetails: function(){
        return this.firstname + " "+ this.lastname;
    }
}
console.log(empInfo.empdetails());