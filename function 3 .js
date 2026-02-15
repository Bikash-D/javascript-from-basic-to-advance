
// function sayMyName(){
//     console.log("b");
// console.log("i");
// console.log("k");
// console.log("a");
// console.log("s");
// console.log("h");
// }
// sayMyName();     

// function addTwoNumbers(number1, number2){
//   console.log(number1 +number2);
    
// }

// function addTwoNumbers(number1, number2){
// let result = number1 + number2
// return result
// return number1 + number2 another way to return 
//       console.log("bikash");  result pachi kehi print hunna
      
//   }
  
// const result = addTwoNumbers(3, 5)
// // console.log("Result: ", result);

// function loginUserMessage(){
// // function loginUserMessage(username = "bikash"){  now username cannot be undefined because of this code
//     // if(username === undefined){
//     if(!username){
//         console.log("please enter a username");
//         return
//     }
//     return `${username}just logged in`
// }
//  console.log(loginUserMessage("bikash"));
// console.log(loginUserMessage());

// // function calculateCartPrice(...num1){  rest operator
// function calculateCartPrice(val1, val2,...num1){
//     return num1
// }
// // console.log(calculateCartPrice(200, 400, 500,2000))

// const user = {
//     username: "bikash",
//     price: 199
// }
// function handleObject(anyobject){
//     console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
    
// }
// // handleObject(user)
// handleObject({
//     username: "bikash",
//     price: 399
// })

// const myNewArray = [200, 400, 100, 600]
// function returnSecondValue(getArray){
//     return getArray[1]
// }

// console.log(returnSecondValue(myNewArray));
// console.log(returnSecondValue([200,400,500,1000]));



// ++++++++++++++++++++++++++++++++++++++++scope++++++++++++++++++++++++++++++++++++

// var c = 300
// let a = 300

// if (true) {
//     let a = 10
// const b = 20
// var c = 30
// }



// console.log(a);
// console.log(b);
// console.log(c);

// +++++++++++++++++++++++++++++++++++++++++++nested scope++++++++++++++++

// function one(){
//     const username = "bikash"
    
//     function two(){
//         const website = "youtube"
//         console.log(username);
//     }
//     // console.log(website);
    

//     two()
// }

// one()

// if (true) {
//     const username = "bikash"
//     if(username === "bikash") {
//         const website = " youtube "
//     console.log(username + website);
    
//     }
    // console.log(website);
    
// }
// // console.log(username);


// // +++++++++++++++++++++++++++++++++interesting+++++++++++++++++++++++

// console.log(addone(5))
// function addone(num){
//     return num + 1
// }
// // addone(5)//

// addTwo(5)
// const addTwo = function(num){
//     return num+2
// }
// // addTwo(5)//

// +++++++++++++++++++++++++++++++++arrow function++++++++++++++++++++
// const user = {
//     username: "bikash",
//     price: 999,

//     welcomeMessage: function() {
// console.log(`${this.username}, welcome to website`);
// console.log(this);

//     }

// }
// user.welcomeMessage()
// user.username = "luffy"
// user.welcomeMessage()
// console.log(this);



// function chai(){
//     let username = "bikash"
//     console.log(this.username);
    
// }
// chai()

// const chai = function (){
//     let username = "bikash"
//          console.log(this.username);
// }
// chai()


// we cna't use this in arrow function
// const chai =  () => {
//     let username = "bikash"
//          console.log(this);
// }

// chai()

// () => {}          arrow function syntax

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }
// console.log(addTwo (4,3))

// const addTwo = (num1, num2) =>  num1 + num2
     
// // {} in curly braces you  need to write return
// // ()   you don't need to write return
// console.log(addTwo (4,3))

// const addTwo = (num1, num2) =>  ({username: "bikash"})

// console.log(addTwo(3,4));

//  const myArray = [2,3,4,5,6]
// // myArray.forEach(function (){})
// myArray.forEach (()=> {})
// console.log(myArray);

