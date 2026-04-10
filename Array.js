const { i, log } = require("mathjs");

let a = [];
console.log(a);

 let b = [10,20,30];
 console.log(b);

 let fruits =new Array('banana','mango','grape');
 console.log(fruits);

 let tools = ['html','css','js']
 tools[2]
 console.log(tools[2])

 let fst = tools[0]
 console.log(fst)

 console.log(tools.length)

 let bee = tools[tools.length -1]
 console.log(bee)

 let s = 'hello'
 let newword = 'H' + s.slice(1);
 console.log(newword)

 let tools1 = ['html','css','js', 'react','rust','python','java'];
 tools1[4]= 'bootstap'
 console.log(tools1)

 tools1.push('nodemon.js')
 console.log(tools1)
 tools1.unshift('angular.js')
 console.log(tools1)
 console.log(tools1.pop())
 console.log(tools1.splice(2,3,4))

console.log(tools1.length)
tools1.length = 5
console.log(tools1)

let tools2 = ['html','css','js', 'react','rust','python','java'];
for(let c =0; c<tools2.length; c++){
    ArraytoUpperCase =tools2[c].toUpperCase()
    console.log(ArraytoUpperCase)
}

let students =['toyin','biodun','simbiat','lanre','lade']
console.log(students)


//TechCrush Class
let item1 = "milk"
let item2 = "milo"
let item3 = "rice"

let items = ["milk", "milo", "rice", 1, 2, 4, true]
console.log(items[0])
console.log(items.length)

//Higher Order Array Methods
 //ForEach Method
 let fruitss = ["apple", "banana", "orange", "grape", "mango"]
 fruitss.forEach(function(fruit){
    console.log("i eat " + fruit)
 })
 let names = ["esther", "john", "doe", "jane", "smith"]
 names.forEach(function(name){
    console.log("TECH_CRUSH_2026_COHORT_6 " + name)
 })

 
 //Map
let scores = [90,80, 70, 60, 50]
let newScores = scores.map(score => score + 5)    //Arrow function
console.log(newScores)
 
let doubled = scores.map(function(score){
    console.log("As a good teacher, i decided to add 5 marks to all my students")
   return score * 2
})
console.log(doubled)

let studentts = ["esther", "john", "doe", "jane", "smith"]
let nameTag = studentts.map(tag =>{
    return "TECH_CRUSH_2026_COHORT_6 "  + tag
})
console.log(nameTag)


//Filter
 let jambScores = [200, 250, 300, 150, 180, 280, 290, 100]
 let passed = jambScores.filter(score => score >= 200)
 console.log(passed)
 let failed = jambScores.filter(function(score){
    return score <= 200
 })
 console.log(failed)

 let ages = [18, 25, 30, 15, 20, 35, 40]
 let adults = ages.filter(function(age){
    if(age >= 18){
        return age
    }
 })
console.log(adults)


//Find Method
const studentName =["john", "Ada", "doe", "jane", "smith", "bola", "john"];
const found = studentName.find(name => name === "john")
console.log(found)


//reduce method and it use two parameters
let cartPrices = [1500, 800, 2200, 450, 1000]
let total = cartPrices.reduce(function(acc, currentPrice){
   return acc + currentPrice;
}, 0)   //the 0, indicate the start value
console.log(total)

let grandTotal = cartPrices.reduce((acc, price) =>{
   return acc + price
}, 1000)
console.log(grandTotal)


//Nomal Array methods (push, pop, shift, unshift)
let colors = ["red", "blue", "green"]
colors.push("yellow")  //add to the end of the aray
console.log(colors)

let lastColor = colors.pop() //remove the last element in array
console.log(colors)
console.log(lastColor)

let firstColor = colors.shift() //remove the firstElement in array
console.log(colors)
console.log(firstColor)

let newLength = colors.unshift("purple")  //add to the beginning of the array
console.log(colors)
console.log(newLength)
//Note: the return type for push and unshift are numbers
//while pop and shift remove from the array
