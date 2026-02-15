// let value = 3
// let negValue = -value
// console.log(negValue);

console.log(6**6);
// console.log(6*6);
// console.log(6%6);
// console.log(6/6);

// let str1 = "hello"
// let str2 = "bikash"

// let str3 = str1 + str2
// console.log(str3);


// console.log("1" + 2 + 2);
// console.log(1 + 2 + "2");
// console.log(1 + 2 * 2 % 2);

// let gameCounter = 100
// gameCounter++
// console.log(gameCounter);

// console.log("2">1);
// 1️⃣ Why does null >= 0 return true?
// When we do:
// console.log(null >= 0); // ✅ true
// 👉 JavaScript converts null to a number before comparison.
// 👉 null is converted to 0.
// 👉 The comparison becomes:

// js
// Copy
// Edit
// 0 >= 0  // ✅ true
// So, the result is true.

// there are two types of datatypes in js 1 primitive  2 non primitive/reference
// primitive 7types: string,number,boolean,null,undefined,symbol,bigInt
// non primitive array,function,objects

// symbol example
// const id = Symbol('123')
// const anotherId = Symbol('123')
// console.log(id === anotherId);

// there are two types of memory in js stack and heap memory
// stack is used in primitve type
// heap memory is used in non primitve type

// let myYoutubename = "bikash@gmail.com"
// let anothername = myYoutubename
// anothername = "bikashis"
// console.log(myYoutubename);

// console.log(anothername);

// let userOne = {
//     email:"bikash@gggg.com",
//     upi: "payment"
// }
//  let userTwo = userOne

// userTwo.email = "bikkkkakhsshsh"

// console.log(userOne.email);
//  console.log(userTwo.email);

// ++++++++++++++++++++++=ARRAY_________________
// const myArr = [0,1,2,3,4,5]

// const myHeroes = ["shaktiman","hatim"]

//  const myArr2 = new Array (1,2,3,4)
//  console.log(myArr[0]);

// array methods
// myArr.push(6)
// myArr.pop()
//  myArr.unshift(0)
//  myArr.shift()
// console.log(myArr.includes(2));
// console.log(myArr.indexOf(2));
// const newArr = myArr.join()
// console.log(myArr);
// console.log(typeof newArr);

// ++++++++++++++++++++++++slice and spice___________

// console.log("A", myArr);
// const myN1 = myArr.slice(1,3)
// console.log(myN1);
// console.log("B",myArr);

// const myn2 = myArr.splice(1,3)
// console.log("C",myArr);

// console.log(myn2);

// const marvel_heroes = ["thor", "ironman", "spiderman"]
// const dc_heroes = ["superman","flash","batman"]
// marvel_heroes.push(dc_heroes)  not very prefered way to merge
// console.log(marvel_heroes);

// const allHeroes = marvel_heroes.concat(dc_heroes)

// const all_new_heroes = [...marvel_heroes,...dc_heroes]
// console.log(all_new_heroes);

// const another_array = [1,2,3,[4,,5,6],7,[6,7,[4,5]]]
// const real_another_array = another_array.flat(Infinity)
// console.log(real_another_array);

// console.log(Array.isArray("bikash"))
// console.log(Array.from("bikash"))
// console.log(Array.from({name: "bikash"}))

// let score1 = 100
// let score2 = 200
// let score3 = 300
// console.log(Array.of(score1, score2, score3));
