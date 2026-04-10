//If-else Statement is meant for decision making while Try and Catch is for Error Handling
let userAge = 21
if (userAge >= 18) {
    console.log("Welcome to club 9ja")
}else{
    console.log("Sorry, you are not allowed to enter")
}

let gender = "hamophrodite"
if (gender === "female") {
    console.log("Welcome to the ladies section")
}else if (gender === "male") {
    console.log("Welcome to the male section")
}else if (gender === "other") {
    console.log("Welcome to the other section")
}else{
    console.log("We dont know where you belong")
}

let userName = "Esther"
let password = "password1234"
if (userName === "Esther" && password === "password123") {
    console.log("Login successful")
}else if (userName === "Esther" || password === "password123") {
    console.log("username or password is incorrect")
}else{
    console.log("Login Failed")
}


let voters = 1
if (voters === 18) {
    console.log("You are eligble to vote")
}else if(voters <=0){
    console.log("You are not eligble to vote")
}else{
    console.log("You are a minor")
}