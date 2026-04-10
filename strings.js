//Methods are used to manipulate the content of a string or number
//We have different functions which is inbuilt function e.g(toLowerCase()etc and they are called methods) and user-defined function e.g (greetins())
//Types of function we have is function declaration, function expression and Arrow function

//lenght of a string
let stringText = "This is a class on string methods"
console.log(stringText.length)   //.length are inbuilt properties in javasccript

//toUpperCase(), toLowerCase()
let capitalLetter = stringText.toUpperCase()   //toLowerCase() are inbuilt methods on javascript
let smallLetter = stringText.toLowerCase()
console.log(capitalLetter)
console.log(smallLetter)

//trim(), trimStart(), trimEnd()
let str = "  Hello, World! "
let frontTrimStr = str.trimStart()
let endTrimStr = str.trimEnd()
console.log(str.trim())
console.log(frontTrimStr)
console.log(endTrimStr)

let signUpName = " Esther"
let signInName = "Esther"
if(signUpName === signInName){
    console.log("Welcome back , Esther")
}else{
    console.log("Invalid login info")
}
//The above will give invalid login info because one of the name has whiteSpace infront of it.

//indexOf() will return the first occurence of that character in the string
let userEmail ="ogbuuzoma413@techcrush@gmail.com"
let emailindex = userEmail.indexOf("@")    //it will return a datatype of number
let wrongIndex = userEmail.indexOf("234")  //it will give me -1 because it doesnt exist in the string given
console.log(emailindex)
console.log(wrongIndex)

//includes() it will return a datatype of boolean which is either true or false
let emailContainsAt = userEmail.includes("@")
console.log(emailContainsAt)

//startWith() it will return a datatype of boolean
let userName = "techCrush Esther 6"
let starts = userName.startsWith("techCrush")
let ends = userName.endsWith("6")
console.log(starts)
console.log(ends)

//slice() and substring are used to cut out a portion of a string,you tell them where to start or stop. 
//and the return datatype is string
let testString = "My name is Esther!"
//let sliceString = testString.slice(0,8)
let sliceString = testString.slice(-5)  //slice see negative value and start counting from the back
let substringString = testString.substring(-5)  //sustring see negative value as 0
console.log(sliceString)
console.log(substringString)

//replace() it replace only the first match it finds and replaceAll() changes every match
let text = "Esther is a techie. Esther loves coding and Esther loves teaching"
let replacedText = text.replace("Esther", "She")
let reoplaceAllText = text.replaceAll("Esther", "She")
console.log(replacedText)
console.log(reoplaceAllText)


const msg = "  Hello, WORLD!  "

let trimmedSpace = msg.trim()
let checkStart = msg.startsWith("Hello")
let checkEnd = msg.endsWith("WORLD!")
let lower = msg.toLowerCase()
let position = msg.indexOf("WORLD")
let replace = msg.replace("WORLD", "NIGERIA")
let replaceAll = msg.replaceAll("L", "1")
let characters = msg.slice(3, 8)
console.log(trimmedSpace)
console.log(checkStart)
console.log(checkEnd)
console.log(lower)
console.log(position)
console.log(replace)
console.log(replaceAll)
console.log(characters)

//Split() breaks a string into an ARRAY of smaller strings 
// by cutting it wherever it finds the seperator you give it
const sentence = "LANGUAGES: Javascript, Python, Java, C++"
let splitSentence = sentence.split(" ")  //return datatype Array
console.log(splitSentence)

let example = "she is a girl, she is a teacher, she is eating"
console.log(example.split(","))

