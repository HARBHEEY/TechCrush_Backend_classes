const numbers = [1, 2, 3, 4, 5]
let newArray = numbers.map(num => {
    return num * 2
})
console.log(newArray)

const scores = [250, 300, 350, 200, 400, 180, 160]
const newScores = scores.filter(function(score){
    return score >= 300
})
console.log(newScores)

const sum = [2000, 3000, 400, 100, 600]
const total = sum.reduce((acc, currentAmount )=> {
    return acc + currentAmount
}, 0)
console.log(total)

const colors = ["blue", "yellow", "red"]
console.log(colors)
colors.push("green")
console.log(colors)

let lastColor = colors.pop()
console.log(colors)
console.log(lastColor)