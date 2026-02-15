
// document.getElementById('title')
// <h1 id=​"title" class=​"heading">​ dom learning on chai aur code​</h1>​
// document.getElementById('title').id
// 'title'
// document.getElementById('title').className
// 'heading'
// document.getElementById('title').getAttribute('id')
// 'title'
// document.getElementById('title').setAttribute('class', 'test heading')
// undefined
// const title = document.getElementById('title')
// title
// <h1 id=​"title" class=​"test heading">​ dom learning on chai aur code​</h1>​
// title.style.backgroundColor = 'green'
// 'green'
// title.style.padding = "15px"
// '15px'
// title.style.borderRadius = "15px"
// '15px'
// document.querySelector('ul')
// <ul>​…​</ul>​
//  const myul = document.querySelector('ul')
// undefined
// myul
// <ul>​…​</ul>​
// myul.querySelector('li')
// <li>​…​</li>​
// const turnGreen = myul.querySelector('li')
// undefined
// turnGreen.style.backgroundColor = "green"
// 'green'
// turnGreen.padding = "15px"
// '15px'
// turnGreen.innerText
// 'one'
// turnGreen.innerText = "five"
// 'five'
// const myH1 = document.querySelectorAll('h1')
// undefined
// myH1
// NodeList [h1#title.heading]
// myH1[0].style.color = 'red'
// 'red'
// tempLiList
// VM3219:1 Uncaught ReferenceError: tempLiList is not defined
//     at <anonymous>:1:1
// (anonymous) @ VM3219:1Understand this errorAI
// const tempLiList = document.querySelectorAll('li')
// undefined
// tempLiList.forEach(function(li{
//     li.style.backgroundColor = 'green'
// })
// VM3437:1 Uncaught SyntaxError: Unexpected token '{'Understand this errorAI
// tempLiList.forEach(function(li){
//     li.style.backgroundColor = 'green'
// })
// document.getElementsByClassName('list-item')
// HTMLCollection(4) [li.list-item, li.list-item, li.list-item, li.list-item]
// const tempClassList = document.getElementsByClassName('list-item')
// undefined
// tempClassList
// HTMLCollection(4) [li.list-item, li.list-item, li.list-item, li.list-item]
// Array.from(tempClassList)
// (4) [li.list-item, li.list-item, li.list-item, li.list-item]0: li.list-item1: li.list-item2: li.list-item3: li.list-itemlength: 4[[Prototype]]: Array(0)at: ƒ at()concat: ƒ concat()constructor: ƒ Array()copyWithin: ƒ copyWithin()entries: ƒ entries()every: ƒ every()fill: ƒ fill()filter: ƒ filter()find: ƒ find()findIndex: ƒ findIndex()findLast: ƒ findLast()findLastIndex: ƒ findLastIndex()flat: ƒ flat()flatMap: ƒ flatMap()forEach: ƒ forEach()includes: ƒ includes()indexOf: ƒ indexOf()join: ƒ join()keys: ƒ keys()lastIndexOf: ƒ lastIndexOf()length: 0map: ƒ map()pop: ƒ pop()push: ƒ push()reduce: ƒ reduce()reduceRight: ƒ reduceRight()reverse: ƒ reverse()shift: ƒ shift()slice: ƒ slice()some: ƒ some()sort: ƒ sort()splice: ƒ splice()toLocaleString: ƒ toLocaleString()toReversed: ƒ toReversed()toSorted: ƒ toSorted()toSpliced: ƒ toSpliced()toString: ƒ toString()unshift: ƒ unshift()values: ƒ values()with: ƒ with()Symbol(Symbol.iterator): ƒ values()Symbol(Symbol.unscopables): {at: true, copyWithin: true, entries: true, fill: true, find: true, …}[[Prototype]]: Object
// const myConvertedArray = Array.from(tempClassList)
// undefined
// myConvertedArray.forEach(function(li){
//   li.style.color = 'orange'  
// })
// undefined
// myConvertedArray.forEach(function(li){
//   li.style.color = 'blue'  
// })
// undefined