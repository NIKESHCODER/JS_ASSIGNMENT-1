//Q1. Add two Numbers
let a = 5;
let b = 5;
let c = a+b;
console.log("Add of two numer a + b = "+c);
//Q2. Find if the conditions are obeyed or not? 
let d = 3;
let e = 4;
if (d < 10 && d < e){
    console.log("True");
    
} else {
    console.log("False");
    
}

// Q3.Check the conditions
// You are given two numbers A�and B�. You need to do the following checks:
// 1. if both are divisible by 10 console true.
// 2. if both are not divisible by 10 console false.
// 3. if one of them only is divisible by 10 console true.
let f = 20;
let g = 31;
if (f%10===0 || g%10===0){
    console.log("true");
    } else {
    console.log("false");
    }
//Q4. Q4.Find the first digit of a 4 digit number
const N = 4567; 
const firstDigit = parseInt(String(N)[0]); 

console.log(firstDigit); 
//Q5.Q5.Find the last digit of a 4 digit number
const u = 4567;
const LastDigit = u % 10;
console.log(LastDigit);
//Q6.Find the remainder
let m = 345;
let n = 10;
let i = m % n 
console.log(i);
// Q7.Multiply two Numbers
let w = 4;
let o = 4;
let p=w*o;
console.log(p);
//Q8. Marks Calculator 
let science = parseInt(prompt("enter the marks science "));
let math = parseInt(prompt("enter the  marks math "));
let sst = parseInt(prompt("entre the marks sst"));
let sum = (science+math+sst);
let average=(science+math+sst)/3;
console.log("sum of total marks = ",sum);
console.log("average of marks = ",average);








