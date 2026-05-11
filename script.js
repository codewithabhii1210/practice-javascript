
// //problem 1

// var a = Number(prompt ('enter your maths marks'));
// var b =   Number (prompt ('enter your physics marks'));
// var c =   Number(prompt ('enter your chemistry marks'));

// var avg = (a+b+c)/3;
// console.log("your avrage of the three no is :-" + avg);


// if (avg>90){
//     console.log("wow , very nice ");

// }else{
//     console.log('try next time  ');
    
// }



//  //  problem 2
 
 
//  var a = Number(prompt ('enter your no 1'));
// var b =   Number (prompt ('enter your no 2 '));
// var sum =(a+b);
// console.log(sum);
// var diff =(a/b);
// console.log(diff);
// var product = (a*b);
// console.log(product);


// //problem 3

//  var a = Number(prompt ('enter your no 1'));
// var b =   Number (prompt ('enter your no 2 '));
// var op= prompt("enter your op");
// if(op="/"){
//     console.log(a/b);
// }else if(op="*"){
//     console.log(a*b);

// }else if(op="-"){
//     console.log(a-b);

// }else if(op="+"){
//     console.log(a+b);
// }else{
//     console.log("Invaild operator");
// }


// //problem 4

// var r = Number(prompt("enter radius of circle"));
// console.log("area of circle "+ 3.14*r*r);



// // problem 5 Swap Two Numbers

// var a = Number(prompt("enter your no 1" ));
// var b = Number(prompt("enter your no 2" ));
// console.log("printing number without swepping:" , a , b );
// [a, b] = [b, a];
// console.log("After swapping:" , a , b);

//  //problem 6 Profit or Loss
// var cp = Number(prompt("enter cost price" ));
//  var sp = Number(prompt("enter selling price " ));
//  if(cp<sp){
//     console.log("profit=" ,sp-cp);

//  }else if (cp>sp){
// console.log("loss=",sp-cp);

// }else{
//     Number (console.log(0));
// }



//  // PROBLEM 7 PERCENTAGE CALCULATOR

// var sub1 = Number(prompt("Enter marks for Subject 1 :"));
// var sub2 = Number(prompt("Enter marks for Subject 2 :"));
// var sub3 = Number(prompt("Enter marks for Subject 3 :"));
// var sub4 = Number(prompt("Enter marks for Subject 4 :"));
// var sub5 = Number(prompt("Enter marks for Subject 5 :"));

// let total = sub1 + sub2 + sub3 + sub4 + sub5;
// let percentage = (total / 500) * 100;

// console.log("Percentage  : " + percentage + "%");

// if (percentage >= 90) {
//     grade = "A+ ";
// } else if (percentage >= 80) {
//     grade = "A ";
// } else if (percentage >= 70) {
//     grade = "B  ";
// } else if (percentage >= 60) {
//     grade = "C";
// } else if (percentage >= 50) {
//     grade = "D";
// } else {
//     grade = "F";
// }

// console.log("Grade       : " + grade);


//  // problem 8     largest of three number


// var a = Number(prompt("Enter first number:"));
// var b = Number(prompt("Enter second number:"));
// var c = Number(prompt("Enter third number:"));


// if (a >= b && a >= c) {
//     largest = a;
// } else if (b >= a && b >= c) {
//     largest = b;
// } else {
//     largest = c;
// }
// console.log("Largest number  : " + largest);


// //  problem 9  Divisibility Check


//   var num = Number(prompt("Enter a number:"));

// if (num % 3 == 0 && num % 5 == 0) {
//     console.log("FizzBuzz");  
// } else if (num % 3 == 0) {
//     console.log("Fizz");       
// } else if (num % 5 == 0) {
//     console.log("Buzz");      
// } else {
//     console.log("None");  
// }


// //  problem 10 Simple Interest


// var P = Number(prompt("Enter Principal amount (₹):"));
// var R = Number(prompt("Enter Rate of Interest (%):"));
// var T = Number(prompt("Enter Time (in years):"));

// var SI = (P * R * T) / 100;

// console.log("Total SI  : ₹" + SI);
// console.log("total amount with SI :  " , SI+P);



// // problem 11 type conversion 

// var a = prompt("Enter first number:");
// var b = prompt("Enter second number:");

// console.log("sum of a , b is " ,a,b);
// var sum = Number(a) +Number(b) ;
// console.log(sum) ;
// console.log("if we dont use the nummber keyword then the js consider  th prompt as a  string but then use the  number consider as int or number so thier sum will happens . ")




// // problem 12
// var marks = Number(prompt("Enter your  marks  :"));
//  if(marks<=33 && marks>=28){
//     console.log("you will get the grace of 5 ");
//     console.log(marks + 5);

//  }else{
//     console.log("grace in milega");
//  }



 //  problem 13
// var user ="admin"
// var usps ="admin123"

// var userin = prompt("enter your user name ");
// var uspsin = prompt("enter your password");

// if(userin== admin && uspsin== usps){
//     console.log("login sussfull");
// }else if(user== ""){
//     console.log("username invaild");

// }else if (user!=admin){
//     console.log("username invaild");

// }else if(usps!=admin123) {
//     console.log("incorrect password");

// }


//problem 14

// var num= Number(prompt("number deeeeee"))

// var a = 1;
// while(a<=num){
//     if(a%2 != 0){
//         console.log(a);
//     }
//     a++
// } 

// problem 15

// var num= Number(prompt("number deeeeee"))
// var a =1 
// while(a<=10){
// console.log(num*a)
// a++
// }


// problem 16 


// var num = Number(prompt("numberr deee re "));
// var a = 1 
// while(a<=num){
// if(num%3==0 && num%5==0){
//     console.log("thala for love ")

// }else if (num%3==0){
//     console.log(csk)
// }else if (num%5==0){
//     console.log("chennai ")
// }
// a++
// }

// problem 17

// var unit  = prompt("bill  ki unit dalo re ")

// if (unit>200){
//     console.log(unit*10)
// }else if (unit>100 || unit <200){
//     console.log(unit*8)
// }else if(unit<100){
//     console.log(unit*5)
// }



// problem 18

//  var salary  =      Number(prompt("salary bataa de  "))

//  if (salary<1200000){
//     console.log(salary)
//  }else if (salary>1200000 && salary<1500000){
//     console.log(salary - (salary*5/100) )
//  }else if (salary>1500000 && salary<2000000){
//     console.log(salary - (salary*10/100) )
//  }else if (salary>2000000 && salary<3000000){
//      console.log(salary - (salary*20/100) )
//  }else if ( salary<3000000){
//      console.log(salary - (salary*30/100) )
//  }


// problem 19

// do{ 
// var user = prompt("enter your name ");
// var password = prompt("enter your password");
// } while(user !="admin" || password != "admin123"   )
//    console.log("login sucessfull");



//problem 20 



                                                          //function
/*
accesanle
 db passowor   --    blx4Y9DtFlgUV5nW


 mongodb+srv://abhisingh12102007_db_user:blx4Y9DtFlgUV5nW@ecommerce-db.rn8luny.mongodb.net/?appName=ecommerce-db



 */
// var arr =[11 ,22,33,44,55,66,77]
// //console.log(arr[arr.length-2]+arr[2])
// arr.reverse(2)


//---------------------------------------------------------------------------------------------------------------------------------

//qustion 1
let num = Number(prompt("enter your number"));
for (let i = 1; i <= num; i++) {
    console.log(i);
}

//qustion 2
let num1 = 100 ;
for (let i = 1; i <= num1; i++) {
    if (i % 2 == 0) {
        console.log(i);
    }
}

//qustion 3
let sum = 0;
for (let i = 1; i <= 10 ; i++) {
    sum = sum + i;
}
  console.log(sum);

//qustion 4
let num3 = Number(prompt("enter your number"));
for (let i = 1; i <= 10; i++) {
  console.log(i + " * " + num3 + " = " + (num3 * i));
}

// qustion 5
let num = 7;
let isPrime = true;

if(num <= 1) {
    isPrime = false;
}

for(let i = 2; i < num; i++) {
    if(num % i === 0) {
        isPrime = false;
        break;
    }
}

if(isPrime) {
    console.log("Prime Number");
} else {
    console.log("Not Prime Number");
}

//-----------------fucntion----------------------------

//qustion 1

var a =Number(prompt("enter number A"));
var b =Number(prompt("enter number B"));
function sum(a, b) {
    var Sum = a + b ;
    return Sum;
}
console.log(sum(a, b));

//qustion 2
let num = Number(prompt("enter your number"));
   function checkNumber(num) {
    if(num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

console.log(checkNumber(num));

// qustion 3
function square(num) {
    return num * num;
}

console.log(square(5));


//qustion 4

function reverseString(str) {
    return str.split("").reverse().join("");
}

console.log(reverseString("hello"));

//qustion 5

function largest(a, b, c) {

    if(a >= b && a >= c) {
            return a;
    }

    else if(b >= a && b >= c) {
        return b;
    }

    else {
        return c;
    }
}

console.log(largest(10, 50, 30));



//---------array------------------
 //qustion 1
 let arr = [10 ,700,30,40,50];

let largest = arr[0];

for(let i = 0; i < arr.length; i++) {

    if(arr[i] > largest) {
        largest = arr[i];
    }
}

console.log("Largest Number =", largest);

// qustion 2

let arr = [10, 20, 30, 40];

let sum = 0;

for(let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
}

console.log("Sum =", sum);

// qustion 3

let arr = [1, 2, 3, 4];

let reversed = [];

for(let i = arr.length - 1; i >= 0; i--) {
    reversed.push(arr[i]);
}

console.log(reversed);

// qustion 4
let arr = [1, 2, 2, 3, 4, 4];

let unique = [];

for(let i = 0; i < arr.length; i++) {

    if(!unique.includes(arr[i])) {
        unique.push(arr[i]);
    }
}

console.log(unique);

// qustion 5
let arr = [10, 50, 90, 70];

let largest = -Infinity;
let secondLargest = -Infinity;

for(let i = 0; i < arr.length; i++) {

    if(arr[i] > largest) {
        secondLargest = largest;
        largest = arr[i];
    }

    else if(arr[i] > secondLargest && arr[i] !== largest) {
        secondLargest = arr[i];
    }
}

console.log("Second Largest =", secondLargest);

// 5 qustion done on the array and 5 qustion done on the function and 5 qustion done on the loop and 5 qustion done on the problem solving .