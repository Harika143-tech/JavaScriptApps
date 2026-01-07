//apply method
const studentInfo = {
    studentdetails :function (qualification,branch){
        return this.rollno+ " " +this.sname+ " " +qualification+ " " +branch;
    }
}
const student = {
    rollno:1234,
    sname:"Harika"
}
console.log(studentInfo.studentdetails.apply(student,["B.tech","cse"]));