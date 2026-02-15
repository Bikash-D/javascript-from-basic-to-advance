// immediatley invoked function

// (function chai(){
//     console.log(`DB CONNECTED`);
    
// })();
// // semicolon ; missing might give error in second code
// ( (name) => {
//     console.log(`DB C0NNECTED TWO ${name}`);
    
// })('bikash')
// ( () => {
//     console.log(`DB C0NNECTED TWO ${chai}`);
    
// })()
// chai()
// global scope polluton hatauna IIFE use garincha

// how javascript execute code + call stack
// javascript execution context
// {}      global execution Context
// function execution context
// eval execution context
// 1> memory (creation phase)  only memory allocation phase in this
// 2> execution phase

// let val1 = 10
// let val2 = 5
// function addNum(num1, num2){
//     let total = num1 + num2
//     return total
// }
// let result1 = addNum(val1, val2)
// let result2 = addNum(10, 2)

// 1> global execution alllocated under this
// 2> memory phase
// val1= undefined
// val2 = undefined
// addNum = defination
// result 1 = undefined
// result 12 = undefined
// 3> execution phase
// val1 = 10
// val2 = 5
// addNum= new variable environment + execution thread
// memory phase
// val1 = undefined
// val2 = undefined
// total = undefined
// executon Context
// num1 = 10
// num2 = 5
// total = 15
// total return on global executipn Context
// now delete happens

// new variable environment+ thread
// memory phase
// execution Context

// +++++++++++++++++++++++++++++control  flow++++++++++++++++++++++++++
// if
// const temperature = 41
// if ( temperature>50 ) {
//     console.log("yup dude temperature is less than 50");
// }else{
//     console.log("nope bitch its not");
    
// }


// {/* < > <= >=!= == ===
// if (condition) {
    
// } */}

// const balance = 1000
// // if (balance>500) console.log("test");
// if (balance < 500) {
//     console.log("less than"); 
// } else if (balance < 750) {
//     console.log("less than 750");
    
// }else{
//     console.log("nope my G your balance is not less you freaking rich");
    
// }

// const userLogggedIn = true
// const debitCard = true
// const logggedInFromEmail = false
// const logggedInFromGoogle = true
// if (userLogggedIn && debitCard) {
//     console.log("okey you wait in the hood i will give you in a min");
// }
// if (logggedInFromEmail || logggedInFromGoogle) {
//     console.log(" yooo one mfkr just logged in crazy");
    
// }

// +++++++++++++++++++++++++++++++++switch case statement+++++++++++++++++++++++++++
// switch (key) {
//     case value:
        
//         break;

//     default:
//         break;
// }

// const month = 3

// switch (month) {
//     case 1:
//         console.log("january");
        
//         break;
//     case 2:
//         console.log("february");
        
//         break;
//     case 3:
//         console.log("march");
        
//         break;
//     case 4:
//         console.log("april");
        
//         break;
   

//     default:
//         console.log("default case matched");
        
//         break;
// }

// +++++++++++++++++++++++++++++++++++++truthy and falsy+++++++++++++++++++++++++
// const userEmail = "h@hitesh.ai"
// if (userEmail) {
//     console.log("got user email");
    
// }else{
//     console.log("nope g didn't get that email");
    
// }
// falsy values 
// 0, -0 BigInt onabort, "", null undefined NaN
// truth values 
// "0", 'false', " ", [], {}, function(){}

// nullish coalescing Operator (??) : null undefined
// let val1;
// // val1 = 5?? 10
// // val1 = null ?? 10
// val1 = undefined ?? 15
// val1 = null ??10?? 20
// console.log(val1);

// ++++++++++++++++++ternary operator++++++++++++++++++++++++++++++
// condition ? true : false
// const iceTeaPrice = 100
// iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80");



