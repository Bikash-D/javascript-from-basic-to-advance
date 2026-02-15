// // api is a talking language between two system'm

// // ++++++++++++++++++++++promises++++++++++++++++++
// // promise is an object represent the eventual completion or failure of asynchronous operation
// // a promises is one of the three Stages  
// // pending
// // fulfilled
// // rejected


// const promiseOne = new Promise(function(resolve, reject){
//     // do an async task
//     // database calls, cryptography, network
//     setTimeout(function(){
//         console.log('async task is complete');
//         resolve()
//     }, 1000)
// })
// // resolve has connection with.then
// promiseOne.then(function(){
//     console.log("Promise consumed");
    
// })
// // ++++++++++++++++++++++++++++++++++++++++


// new Promise(function(resolve, reject){
//     setTimeout(function(){
//         console.log("async task 2");
//         resolve()
//     }, 1000)
// }).then(function(){
//     console.log("async 2 resolved");
    
// })


// // ++++++++++++++++++++++++++++++++
// // const promiseThree = new Promise(function(resolve, reject){
// //     setTimeout(function(){
// //         resolve({username: "chai", email:"chai@example.com"})

// //     }, 1000)
// // })
// // promiseThree.then(function(user){
// // console.log(user);

// // })


// // +++++++++++++++++++++++++++++++++
// // const promiseFour = new Promise (function(resolve, reject){
// //     setTimeout(function(){
// //         let error = true
// //         // let error = false;
// //         if (!error) {
// //             resolve({username: "bikash", password: "123"})
// //         }else{
// //             reject('ERROR: Something went wrong')
        
// //         }
// //     }, 1000)
// // })
// // const username = promiseFour.then((user) =>{
// // console.log(user);
// // return user.username;

// // }).then((username) =>{
// //     console.log(username);
    
// // }).catch(function(error){
// //     console.log(error);
    
// // }).finally(() => console.log("the promise is either resolved or rejeceted"));

// // ++++++++++++++++++++++++++++++++++++++++

// // const promiseFive = new Promise(function(resolve, reject){
// //     setTimeout(function(){
// //         let error = true
// //         if (!error) {
// //             resolve({username: "javascript", password: "123"})
// //         }else{
// //             reject('ERROR: js went wrong')
        
// //         }
// //     }, 1000)
// // });

// // async function consumePromiseFive(){
// //   try {
// //     const response = await promiseFive
// //     console.log(response);
// //   } catch (error) {
// //     console.log(error);
    
// //   }
   
// // }
// // consumePromiseFive()




// // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// // async function getAllUsers(){
// //   try {
// //     const response = await fetch('https://jsonplaceholder.typicode.com/users')

// //        const data = await response.json()
// //        console.log(data);
       
// //   } catch (error) {
// //     console.log("E: ", error);
// //   }
// //   }
// // getAllUsers()

// // +++++++++++++++++++++++++++++++++++
// // fetch('https://jsonplaceholder.typicode.com/users')
// // .then((response) => {
// //     return response.json()
// // })
// // .then((data) =>{
// //     console.log(data);
    
// // })
// // .catch((error) => console.log(error))

// // +++++++++++++++++++++++++fetch ++++++++++++++++++++++++++++++++++===
// // learn from chatgpt


// // ++++++++++++++++++++++++object oriented  in javascript
// // technically there is no classes in  javascript
// // javascript is  a prototype based languagwe
// // +++++++++++++++++OOP+++++++++++++++++++++

// // ++++object
// // collection of properities and methods
// // properties = variable constant methods= function

// // why use OOP

// // parts of OOP
// // object literal {}

// // constructor function
// // protoytypes
// // classes
// // Instances(new, this)

// // 4 pillars 
// // abstraction
// // encapsulation
// // inheritance
// // polymorphism

// const user = {
//     username: "bikash",
//     loginCount: 8,
//     signedIn: true,

//     getUserDetails: function(){
// // console.log("got user details from database");
// // console.log(`Username: ${this.username}`);
// // console.log(this);


//     }
// }
// console.log(user.username);
// console.log(user.getUserDetails());
// console.log(this);  answer will be empty parenthesis(obejct{})

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// const promiseOne = new Promise()
// const date = new Date()
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// function User(username, loginCount, isLoggedIn){
// this.username = username
// this.loginCount = loginCount;
// this.isLoggedIn = isLoggedIn;
// this.isLoggedIn = isLoggedIn

// this.greeting = function(){
//     console.log(`welcome ${this.username}`);
    
// }
// return this
// }
// const userOne =new User("bikash", 12, true)
// const userTwo = new User("chai aur code", 11, false)
// console.log(userOne);
// console.log(userTwo);
// we used new keyword as you can see so value doesn't override 
// return this is written to make code look professional it is not mandatory but a good practice
// console.log(userOne.constructor);
