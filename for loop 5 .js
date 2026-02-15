// for loop
// for (let i = 0; i < 10; i++) {
//     const element = i;
//     if (element ==5) {
//         console.log("5 is best number ain't it");
        
//     }
//     // console.log(element);
    
// }

// for (let i = 0; i <=10; i++) {
//     console.log(`Outer loop value: ${i}`);
// for (let j = 0; j <=10; j++) {
//     // console.log(`Inner loop value ${j} and inner loop ${i}`);
//     // console.log(i + '*' + j + ' = ' + i*j);
    
// }

// }

// let myArray = ["flash", "batman", "superman"]
// for (let index = 0; index < myArray.length; index++) {
//     const element = myArray[index];
//     console.log(element);
    
// }

// +++++++++++++++++ break and continue++++++++++++++++++
// for (let index = 1; index <= 20; index++) {
//     if (index ==5) {
//         console.log("yoo G 5 is detected");
//         break
//     }
// console.log(`value of i is ${index}`);
    
// }

// +++++continue+++
// for (let index = 1; index <= 20; index++) {
//     if (index ==5) {
// //         console.log("yoo G 5 is detected");
// //         continue
// //     }
// // console.log(`value of i is ${index}`);
    
// // }

// // ++++++++++++++++++++while and do while loop+++++++++++++++++++++++++++++++++

// let index = 0
// while (index<=10) {
//     console.log(`Value of index is ${index}`);
//     index = index +2
    
// }

// let myArray = ['flash', "batman", "superman"]
// let arr = 0
// while (arr< myArray.length) {
//     console.log(`value is ${myArray[arr]}`);
//     arr = arr+1
    
// }


// let score = 11
// let score = 1
// do {
//     console.log(`score is ${score}`);
//     score++
// } while (score<=10);           

// _____=+++++++++++++++++++++++++++++for of+++++++++++++++++++++++
// const arr = [1,2,3,4,5]
// for (const num of arr) {
//     console.log(num);
    
// }

// const greeting = "hello world"
// for (const greet of greeting) {
//     // console.log(`each char is ${greet}`)
    
// }

                    // maps++++++++++++++++++++++++++

// const map = new Map()
// map.set('in', "india")
// map.set('usa', "united atate of america")
// map.set('fr', "france")
// // console.log(map);
// for (const [key, value] of map) {
//     console.log(key, ':-', value);
    
// }

// const myObject = {
// 'game1': 'NFS',
// 'game2': 'Spiderman'
// }
// for (const [key, value] of myObject) {
//     console.log(key, ':-', value);
    
// }

// for of is not working on object

// +++++++++++++++++++++++++for in ++++++++++++++++++++++++++++++++

// const myObject = {
//     js: 'javascript',
//     cpp: 'c++',
//     rb: 'ruby',
//     swift: 'swift by apple'
// }
// for (const key in myObject) {
// //   console.log(myObject[key]);
// //   console.log(`${key} shortcut is for ${myObject[key]}`);
  
// }

// const programming = ["js","rb", "py", "java", "cpp"]
// for (const key in programming) {
// console.log(programming[key]);

// }

// +++++++++++++++++++++++++for each loop+++++++++++++++++++++++++
const coding = ["js","ruby", "java", "python", "cpp"]

// coding.forEach(  function  (item) {
//     console.log(item);
    
// })

// coding.forEach( (val) => {
//     console.log(val);
// })

// function printMe(item){
//     console.log(item);
    
// }
// coding.forEach(printMe)

// coding.forEach( (item, index, arr) => {
// console.log(item,index,arr);

// })

// const myCoding =[
//     {
//         languageName: "javascript",
//         languageFileName: "js"
//     }

//     {
        
//     }

//      {
 
//     }
// ]
// myCoding.forEach( (item) => {
//     console.log(item.languageName);
    
// })

// const myCoding = [
//     {
//         languageName: "javascript",
//         languageFileName: "js"
//     },
//     {
//         languageName: "python",
//         languageFileName: "py"
//     },
//     {
//         languageName: "java",
//         languageFileName: "java"
//     }
// ];

// myCoding.forEach((item) => {
//     console.log(item.languageName, item.languageFileName);
// });
