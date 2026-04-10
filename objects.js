//objects
let obj = {
    name: "Esther",
    age: 25,
    profession: "Developer",
}
let student = {
    name: "Ngozi Adeyemi",
    age: 21,
    department: "Computer Science",
    isEnrolled: true,
}
console.log(student.name)
console.log(student["department"])

//Destructuring methods
let employee = {
    name: "Tunde Balogun",
    role: "Frontend Developer",
    salary: 450000,
    city: "Lagos"
}
const {name, salary} = employee
const {city: town} =employee    //renaming the key
console.log(name)
console.log(salary)
console.log(town)



//Spread and rest operators,spread operators uses three dots
//spread opens up an array or object and sread its items out
let profile = {name: "Ada", age: 22}
//copy and add new properties
let updatedPtofiles = {
    ...profile,
    city: "Abuja"
}
console.log(updatedPtofiles)
 //rest operators collect he remaining items into a new array or objects
const {nombre, ...rest} = {
    name: "Emeka",
    age: 25,
    city: "lagos"
}
console.log(rest)

//iterating over object
const user = {
    name: "Esther",
    password: "12345",
    isFemale: true,
    city: "lagos",
    age: 25
}
console.log(Object.keys(user))
console.log(Object.values(user))
console.log(Object.entries(user))

//But if you want individual answer, you use the for method
//For in loop
// for(let key in user){
//     console.log("These are the keys : " + key)
//     console.log("These are the values :" + user[key])
// }


//Error handling
//synthax error //Reference error //try and catch error

try{
    //Code that might fail goes here
    let result = 10/0
    console.log(result)
    undefinedFunction() //This will caudse an error
    console.log("This line will Not run")
}catch(error) {
    //This only runs if something goes wrong
    console.log("An error occured: " + error )
}
console.log("The program continues here.")


try{
    let age = 25
    console.log(age.length())
}catch(error){
    console.log("An error occured: " + error.message)
}


function loadUserData(userId){
    console.log("starting to load data...")
    try{
        if(!userId.startsWith("BAD")){
            throw new Error("User ID must start with BAD")
        }
        console.log("Data loaded for user: " + userId)
    } catch(error){
        console.log("Failed: " + error.message)
    }finally {
        console.log("Loading complete, Closing connection.")  //Always run
    }
}
loadUserData("BAD-1234")