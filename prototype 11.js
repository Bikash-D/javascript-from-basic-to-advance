// // ++++++++++++++++++++this thing is only discussed after 1,2 experience but 
// // there is no harm in learning 

// // array is also object in javascript

// // everything is technically object in javascript
// function multipleBy5(num){
//     return num*5
// }
// multipleBy5(5)
// multipleBy5.power = 2

// console.log(multipleBy5(5));
// console.log(multipleBy5.power);
// console.log(multipleBy5.prototype);

// function createUser(username, score){
// this.username = username
// this.score = score
// }
//  createUser.prototype.increment = function(){
//    this.score++
//  }
//  createUser.prototype.printMe = function(){
//     console.log(`score is ${this.score}`);
    
//  }
//  const chai = new createUser("chai", 25)
//  const tea =   createUser("tea", 250)

//  chai.printMe()
 
// +++++++++++++++++++++++++++++++++++++++++++++++++++/++++++++++++++=


// let myName = "bikash"
// console.log(myName.trueLength);

// let myHeroes =["thor", "spiderman"]

// let heroPower = {
//     thor: "hammer",
//     spiderman: "sling",

//     getSpiderPower: function () {
//         console.log(`spidy power is ${this.spiderman}`);
        
        
//     }
// }
// Object.prototype.bikash = function () {
//     console.log(`bikash is present in all objects`);
    
// }
// Array.prototype.heyBikash = function () {
//     console.log(`Bikash says hello`);
    
// }
// // heroPower.bikash()
// // myHeroes.bikash()
// // heroPower.heyBikash()


// // _________________________________________
// // inheritance

// // __proto__ = old method to use propertites of object
// // /modern syntax
// Object.setPrototypeOf(TeachingSupport, Teacher)

// ++++++++++++++++++++++++call and this in js +++++++++++++++++++++++++

// function SetUsername(username){
//     // complex db calls
//     this.username = username
//     console.log("called");
    
// }
// function createUser(username,email,password){
//     SetUsername.call(this, username)

//     this.email = email
//     this.password = password
// }
// // const chai = new createUser("chai", "chai@fb.com", "123")
// // console.log(chai)

// // // ++++++++++++++++++++++++++++++++++++++++classes_+++++++++++++++++
// class User{
//     constructor (username, email, password){
//     this.username = username;
//     this.email = email;
// //     this.password = password;
// }

// // encryptPassword(){
// // //     return `${this.password}abc`
// // // }
// // // changeUsername(){
// // //     return `${this.username.toUpperCase()}`
// // // }
// // // }
// // // console.log(Chai.encryptPassword());
// // // console.log(Chai.changeUsername());

// // // behind the scene
// function User(username, email, password){
//     this.username = username;
//     this.email = email;
//     this.password = password;
// }
// User.prototype.encryptPassword = function(){
//     return `${this.password}abc`
// }


//  const tea = new User("tea", "tea@fb.com", "123")
//  console.log(tea.encryptPassword());
// console.log(tea.changeUsername());

// ++++++++++++++++++++++inheritance+++++++++++++++++++++++
// class User {


// constructor(username){
// this.username = username

// }
// logMe(){
//     console.log(`USERNAME is ${this.username}`);
    
// }
// }
// class Teacher extends   User{
//     constructor(username, email, password){
//         super(username)
//         this.email = email
//         this.password = password
//     }

//     addCourse(){
//         console.log(`A new course was added by ${this.username}`);
        
//     }
// }

// const chai = new Teacher("chai", "chai@teacher.com", "123")

// chai.addCourse()

// const masalaChai = new User("masalaChai")
// // masalaChai.addCourse()
// masalaChai.logMe()

// // ++++++++++++++++++++++statis prooperties++++++++++++++++
// class User{
//     constructor(username){
// this.username = username
//     }
//     logMe(){
//         console.log(`Username: ${this.username}`);
        
//     }
//    static createId(){
//         return `123`
//     }
// }

// const hitesh = new User("hitesh")
// // console.log(hitesh.createId());

// class Teacher extends User {
//     constructor(username, email){

//         super(username)
//         this.email = email
//     }
// }
// const iphone = new Teacher ("iphone", "i@phone.com")
// iphone.logMe();
// console.log(iphone.logMe());

// +++++++++++++++++++++bind++++++++++++++++++++++++++++
// learn from chatGPT

// ++++++++++++++object+++++++++++++

// const descripter = Object.getOwnPropertyDescriptor(Math, "PI")
// console.log(descripter);

// console.log(Math.PI);
// Math.PI = 5
// console.log(Math.PI);

// const chai = {
//     name: 'gineger',
//     price: 250,
//     isAvailable: true,

//     orderChai: function(){
//         console.log("chai banena");
        
//     }
// }
// console.log(Object.getOwnPropertyDescriptor(chai, "name"));

// Object.defineProperty(chai, 'name',{
//     // writable: false,
//     enumerable: true
// })
// console.log(Object.getOwnPropertyDescriptor(chai, "name"));

// for (let [key, value] of Object.entries(chai)) {
//     if (typeof value !== 'function') {
        
//         console.log(`${key} : ${value}`);
//     }
    
// }

