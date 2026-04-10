const readline = require("readline")
const rl3 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  rl3.question("Welcome to the ice cream shop! What flavor would you like? (chocolate, vanilla, strawberry): ", function(flavor) {
    switch (flavor.toLowerCase()) {
      case "chocolate":
        console.log("You got chocolate ice cream!");
        break;
      case "vanilla":
        console.log("You got vanilla ice cream!");
        break;
      case "strawberry":
        console.log("You got strawberry ice cream!");
        break;
      default:
        console.log("Sorry, that flavor is not available.");
    }
    rl3.close();
  });
  