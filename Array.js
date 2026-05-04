// Array
 let fruits = ['apples','oranges', 'bananas']

// //Indexing in Arrays
// let fruitsIndex = fruits[3]
// alert(fruitsIndex)

let cars = new Array('Toyota', 'Benz', 'Volvo')
alert(cars)
// Find Number of Items
let numberOfItems = fruits.length
alert(numberOfItems)

// Add Item to an end
let addItem = fruits.push('grapes','watermelon')
alert(fruits)
alert(addItem)

// Remove Item from an end
fruits.pop()
alert(fruits)

//Adding an Item to the Beginning
fruits.unshift('watermelon')
alert(fruits)

// Remove Item from Beginning
fruits.shift()
alert(fruits)
// Replacing an items
fruits.splice(1,2, 'watermelon')
alert(fruits)

fruits.splice(1,0, 'watermelon')
alert(fruits)