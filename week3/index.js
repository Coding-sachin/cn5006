function EmployeeInfo(name, Salary) 
{ 
console.log("Welcome " + name + " Your monthly Salary is " + Salary); 
} 
   
// Display current date and time 
const currentDateTime = new Date();
console.log("This is my first program"); 
console.log("Programe run on : " +  currentDateTime.toLocaleString()); 

var EmpName = "Sachin"; 
var EmpSalary = 50000; 
   
 // Calling the function 
 EmployeeInfo(EmpName, EmpSalary); 

 //This is for Second Exercise
 const EmpSkills= (skills, Name,LabGrp)=> {
     console.log(" Student ID "+ Name+ "Expert in "+ skills) 
  console.log("Lab Group Name",LabGrp) 
}
{
EmpSkills("java","U3044443 ", "9") 
}

// code for third Exercise 
const student= require('./StudentInfo')  
const person = require('./Person')  
// because getName is the function so we use ()  
console.log("Student Name:" +student.getName())   
console.log(student.Location())  
console.log(student.dob) 

// because dob is a variable so we do nt use ()  
console.log(student.Studentgrade())  
console.log("grade is "+student.Studentgrade(55) ) 
person1= new person("Jim","USA","myemail@gmail.com")  
console.log("using Person Module",person1.getPersonInfo()) 
console.log("Programe ended")

// Exercise 4 - OS Module

const os = require("os");
const util = require("util");

console.log("Temporary Directory: " + os.tmpdir());
console.log("Hostname: " + os.hostname());
console.log("OS: " + os.platform() + " Release: " + os.release());

console.log("Uptime: " + (os.uptime() / 3600).toFixed(2) + " hours");

console.log("User Info:");
console.log(util.inspect(os.userInfo()));

console.log("Total Memory: " + (os.totalmem() / 1000000000).toFixed(2) + " GB");
console.log("Free Memory: " + (os.freemem() / 1000000000).toFixed(2) + " GB");

console.log("CPU:");
console.log(util.inspect(os.cpus()));

console.log("Network Interfaces:");
console.log(util.inspect(os.networkInterfaces()));

console.log("Program ended");