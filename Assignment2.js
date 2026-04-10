//forEach
const numbers = [2, 4, 6, 8, 10]
numbers.forEach(function(num){
    console.log(num * 2)
})
const names = ["Esther", "John", "Ada", "Mike"];
names.forEach(function(name){
    console.log("Hello " + name)
})

//Map
const numbering = [1, 2, 3, 4, 5]
let eachNumber = numbering.map(num => {
    return num ** 2
})
console.log(eachNumber)
const prices = [100, 200, 300]
let eachPrice = prices.map(price => {
    return price *0.9
})
console.log(eachPrice)

//Filter
const number3 = [5, 12, 8, 20, 3];
let greaterNumber = number3.filter(num => num > 10)
console.log(greaterNumber)
const ages = [15, 22, 17, 30, 18];
let onlyAges = ages.filter((age) => {
    return age >= 18
})
console.log(onlyAges)

//Bonus Question
const numbers4 = [10, 15, 20, 25, 30];
let filtered =  numbers4.filter(num => num > 20)
let doubled = filtered.map(num => num * 2)
console.log(filtered)
console.log(doubled)