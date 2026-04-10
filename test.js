let str = "Coding is fun"
let word = str.slice(0, 6)
console.log(word)
let fun = str.substring(10, 13)
console.log(fun)
let get = str.slice(7,9)
console.log(get)

const colors = "red,green,blue,yellow"
let colorSplit = colors.split(",")
let joined = colorSplit.join(" - ")
console.log(colorSplit)
console.log(joined)

const url = "/api/v1/users"
let api = url.split("/")
let  v1 = api[2]
console.log(api)
console.log(v1)


const email = "test@school.edu"
let username = email.slice(0, 4)
let check = email.endsWith(".edu")
let replaced = email.replace("@", "AT")
console.log(username)
console.log(check)
console.log(replaced)
