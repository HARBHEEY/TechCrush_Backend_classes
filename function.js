//function is a reuseable block of code,that carries out a particular action
// function functionName(){
//     //code to be executed
// }

function greet(){
    console.log("Welcome back, Esther!")
}
greet()

function fareWell(name){
    console.log("see you again" + name)
}
fareWell(" Abiodun")
//Static function
function add(){
    let a = 5
    let b = 10
    return a + b
}
console.log(add())

//Dynamic function
function addition(a, b){
    return a + b
}
console.log(addition(7, 7))  //u can always change the value


function isAdult(age){
    return age >= 18
}
console.log(isAdult(20))
console.log(isAdult(16))