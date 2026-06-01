let firstName = "Mark";
let lastName = "Dave";

console.log(`firstName:${firstName} lastName:${lastName}`);
firstName = "Mike";
console.log(`firstName: ${firstName}`);

const studentId = "STU-00123";
console.log(`studentId: ${studentId}`);

const gpa = 3.914;
const isEnrolled = true;
const graduationDate = null;
console.log(`gpa:${gpa}, isEnrolled:${isEnrolled}, graduationDate:${graduationDate}`);

// const studentProfile = {
//     firstName: "Mark",
//     lastName: "Dave",
//     studentId: "STU-00123",
//     gpa: 3.914,
//     isEnrolled: true,
//     graduationDate: null,
// }
// console.log(studentProfile);

// Task 2 — Operators
let totalScore = 0;
const firstTest = 45;
const secondTest = 30;
totalScore = firstTest + secondTest;
console.log(`testScore: ${totalScore}`);
totalScore -= 5;
console.log(`Deduction: ${totalScore}`);
totalScore *= totalScore;
console.log(`Bonus: ${totalScore}`);
totalScore++
console.log(`Increment: ${totalScore}`);
totalScore %= 7;
console.log(`Remainder: ${totalScore}`);

//  technically age ought to be an intiger, however Javascript does not have a special data type for an integer , 
//  all numberbers in JS whether whole or decimal belongs to the type: Number 
let studentAge = "19";
studentAge = Number(studentAge);
console.log(studentAge, typeof studentAge);
//  parseFloat suits better for conversion of string to a floating point number
let examScore = "74.5"
examScore = parseFloat(examScore);
console.log(examScore, typeof examScore);


let passMark = "50";
passMark = Number(passMark);
console.log(passMark, typeof passMark);

// .toString method is more explicit and clean
let studentName = 101;
let str = studentName.toString()
console.log(str, typeof str);

if (examScore > passMark) {
    console.log(true);
} else (false);

// Task 4 — Conditional Statements
let score = 51;
let grade;
// console.log(`score: ${score}`);
// console.log(`score: ${score}`);
// console.log(`score: ${score}`);


if (score >= 70 && score <= 100) {
    grade = "A -Distinction";
} else if (score >= 60 && score <= 69) {
    grade = "B - Merit";
} else if (score >= 50 && score <= 59) {
    grade = "C - Pass";
} else if (score >= 40 && score <= 49) {
    grade = "D - Near Pass";
} else {
    grade = "F - Fail";
}

console.log(score, grade);

// Part  b
function getMonth(monthNumber) {
    switch (monthNumber) {
        case 1:
            console.log("January");
            break;
        case 2:
            console.log("February");
            break;
        case 3:
            console.log("March");
            break;
        case 4:
            console.log("April");
            break;
        case 5:
            console.log("May");
            break;
        case 6:
            console.log("June");
            break;
        case 7:
            console.log("July");
            break;
        case 8:
            console.log("August");
            break;
        case 9:
            console.log("September");
            break;
        case 10:
            console.log("October");
            break;
        case 11:
            console.log("November");
            break;
        case 12:
            console.log("December");
            break;
        default:
            console.log("Invalid month number");
    }
}


getMonth(1);   // January
getMonth(7);   // July
getMonth(15);  // Invalid month number












