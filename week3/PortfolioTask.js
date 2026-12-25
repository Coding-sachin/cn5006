const fullName = "Sachin";
const studentID = "U3044443";
const labGroup = "9";

// Display Student Information
console.log("Student Name: " + fullName);
console.log("Student ID: " + studentID);
console.log("Lab Group: " + labGroup);

// Display Current Date and Time
const currentDate = new Date();
console.log("Current Date and Time: " + currentDate.toLocaleString());

// Arrow Function
const favouriteLanguage = () => {
    console.log("Favourite Programming Language: Java");
};

// Call the Arrow Function
favouriteLanguage();

// Calculate Verification Number
const lastFourDigits = studentID.slice(-4); // "4443"
let verificationNumber = 0;

for (let digit of lastFourDigits) {
    verificationNumber += Number(digit);
}

console.log("Verification Number: " + verificationNumber);