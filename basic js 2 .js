// const name = "bikash"
// const repoCount = 50

// console.log(name + repoCount); not very good/prefered way to use in string
// console.log(`hello my name is ${name} and my repo count is ${repoCount}`);  this is more prefered way to use in string

// const gameName = new String ('bikashbhan-b')
// // console.log(gameName[0]);
// console.log(gameName.__proto__);

// console.log(gameName.length);
// console.log(gameName.toUpperCase());
// console.log(gameName.charAt(3));
// console.log(gameName.indexOf('s'));

// const newString = gameName.substring(0, 4)
// console.log(newString);

// const anotherString = gameName.slice(-8, 4)
// console.log(anotherString);

// const newString = '     hitesh   '   
// console.log(newString);
// console.log(newString.trim());



// const url = "https://bikash.com/hitesh%20bhandari";
// console.log(url.replace('%20', '-'));
// console.log(url.includes('hitesh'));



// const score = 400

// const balance = new Number(100)
// console.log(score);
// console.log(balance);
// console.log(balance.toString().length);
// console.log(balance.toFixed(2));

// const otherNumber = 123.8994

// console.log(otherNumber.toPrecision(4));

// const hundreds = 10000000
// console.log(hundreds.toLocaleString('en-IN'));

// +++++++++++++++++++++math+++++++++++++++
// console.log(Math.abs(-4));    postive will be postitve negative will be positive
// console.log(Math.round(4.5));
// console.log(Math.ceil(4.2));  will give only upper value if it is even slightly greater than 4
// console.log(Math.floor(4.2));   will give only lower value
// console.log(Math.min(2,6,8,9));
// console.log(Math.max(2,6,8,9));

// console.log((Math.random()*10) +1);

// const min = 10
// const max = 20
// console.log(Math.floor(Math.random() * (max - min + 1)) + min)

// _++++++++++++++++++++++++date and time+++++++++++

// let myDate = new Date()
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toLocaleString());
// console.log(typeof myDate);

// let myCreatedDate = new Date("2023-01-14")
// // console.log(myCreatedDate.toDateString());

// let myTimeStamp = Date.now()
// console.log(myTimeStamp);
// console.log(myCreatedDate.getTime());
// console.log(Math.floor(Date.now()/1000));

// newDate.toLocaleString('default',{
//     weekday: "long",
// })

// +++++++++++++++++++OBJECT+++++++++++++++++
// object literals
// const mySym = Symbol("key1")

// const jsUser ={
//     name: "bikash",
//    [mySym]: "mykey1",
    // "full name":  "bikash bhandari", <<<<  2  >>>>>>>>>>>
    // age: "19",
    // location: "ktm",
    // email: "bikash@gmail.com",
    // isLoggedIn: false,
    // lastLoginDays: ["monday", "saturday"]
// }
// console.log(jsUser.email)  one of the way to access in object but there is one other way which might be better   2 cant be accessed by this method
// console.log(jsUser["email"]);
// console.log(jsUser[mySym]);
// jsUser.email = "chatgptai@gmail.com"
// Object.freeze(jsUser)
// jsUser.email = "again ai bikash@gmail.com",
// console.log(jsUser);

// jsUser.greeting = function(){
//     console.log("hello js user");
    
// }
// jsUser.greetingTwo = function(){
//     console.log(`hello js user,${this.name}`);
    
// }
// // console.log(jsUser.greeting();
// jsUser.greetingTwo();

// const tinderUser = new Object()
// const tinderUser = {}
// tinderUser.id = "123abc"
// tinderUser.name = "bikash"
// tinderUser.isLoggedIn = false
// // console.log(tinderUser);
// const regularUser = {
//     email: "bikashgmail.com",
//     fullname: {
//         userFullname: {
//             firstName: "bikash",
//             lastName: "bhandari"
//         }
//     }

// }
// console.log(regularUser.fullname);

// const obj1 = {1: "a", 2: "b"}
// const obj2 = {3: "a", 4: "b"}

// // const obj3 = {obj1, obj2} not prefered way to merge
// // const obj3 = Object.assign({}, obj1, obj2)
// // const obj3 = {...obj1,...obj2}   most preferedd way to use while merging
// console.log(obj3);

// const users = [
//     {
//         id:1,
//         email:"bikash@gmail.com"
//     },
// {

// },
// ]
// // user[1].email
// console.log(tinderUser);
// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(tinderUser.hasOwnProperty('isLoggedIn'));

// const course = {
//     coursename: "js in hindi",
//     price: "999",
//     courseInstructor: "hitesh"
// }
// // course.courseInstructor
// // const {courseInstructor: instructor} = course  we distructured object by using : and wrote instructor which made shorter to console
// console.log(instructor);

// +++++++++++++++++++++++++++++++++++json++++++++++++++++++++++++++++
// {
//     "name": "bikash",
//     "coursename": "js in hindi",
//     "price": "free"
// }
// console.log(coursename);

