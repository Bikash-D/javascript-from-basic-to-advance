// const coding = ["js","ruby", "java", "python", "cpp"]

// const values = coding.forEach( (item) => {
//     console.log(item);
//     return
// })
// console.log(values);

// below shows two method one with for each and one with filter
// const myNums = [1,2,3,4,5,6,7,8,9,10]
// // const newNums = myNums.filter( (num) => num>4)
// const newNums = myNums.filter( (num) => {
//    return num>4
// // })
// const newNums = []

// myNums.foreach( (num)=> {
//     if (num>4) {
//         newNums.push(num)
//     }
// })

// console.log(newNums);
// {} if used scope you need to write return otherwise no you don't need to

// // ++++++++++++++++++++++++++++++++++++++++map+++++++++++++++++++++++++++++
// const myNumbers= [1,2,3,4,5,6,7,8,9,10]

// //  const newNums = myNumbers.map( (num)=> num + 10)
//  const newNums = myNumbers.map( (num)=>{return num + 10})


// const newNums = myNumbers.map((num) => num *10)
//                          .map( (num) => num + 1)
//                          .filter( (num) => num>=40)
//  console.log(newNums);

// ++++++++++++++++++++++++++++++++++++reduce method++++++++++++++++++++++++++++
// +++++++++below shows two method
const myNums = [1,2,3]

// const myTotal = myNums.reduce(function (acc,currval){
//     console.log(`acc: ${acc} and currval: ${currval}`);
    
//     return acc + currval
// }, 3)

// const myTotal = myNums.reduce( (acc, curr) => acc+curr, 0)
//  console.log(myTotal);
 
// const shoppingCart = [
//     {
//         itemName: "js course",
//         price: 299
//     },
//     {
//         itemName: "python course",
//         price: 1299
//     },
//     {
//         itemName: "mobile development course",
//         price: 23499
//     },
// ]
//   const priceToPay = shoppingCart.reduce ((acc, item) => acc + item.price, 0)
// console.log(priceToPay);

