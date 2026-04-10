//Substring & Slice
const str ="Nigeria is awesome";
let extract1 = str.substring(0,7)
console.log(extract1)
let extract2 = str.slice(11,18)
console.log(extract2)
let extract3 = str.slice(8,10)
console.log(extract3)

//Split
const names = "John,Jane,Doe";
let split = names.split(",")
console.log(split)
let join = split.join(" ")
console.log(join)
const path = "/user/home/docs";
let split2 = path.split("/")
console.log(split2)
let home = split2[2]
console.log(home)

//MIX
const email = "user@example.com";
let userName = email.split("@")[0]
console.log(userName)
let check = email.endsWith(".com")
console.log(check)
let replace = email.replace("@", "AT")
console.log(replace)