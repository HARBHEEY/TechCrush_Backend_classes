//importing readline module
const readline = require('readline');
  
  // Create readline interface
  const rline = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  // create Function to determine grade
  function Grade(score) {
    if (score >= 90) {
      console.log("Excellent! You got an A!");
    } else if (score >= 80) {
      console.log("Good job! You got a B.");
    } else if (score >= 70) {
      console.log("Nice effort! You got a C.");
    } else if (score >= 60) {
      console.log("You passed with a D.");
    } else {
      console.log("You failed. Try harder next time!");
    }
  }

  // create Function to determine grad
  function Grade1(userName, score) {
    console.log(`Hello, ${userName}!`);
    console.log(`Your score is: ${score}`);

    Grade(score);
  }

 //Grade(45);
  
  // Prompt the user
 // rline.question('query', response or call back ){}

  rline.question("Enter your name: ", (input1) =>{
    rline.question("Enter your score: ", (input2) =>{

    const userName = input1.trim(); // Trim whitespace from the name
    const userScore = parseInt(input2);
    
      //console.log(`This is my name: ${userName} and my score is ${userScore}`)
      if (!isNaN(userScore) && userScore >= 0 && userScore <= 100) {
        Grade1(userName, userScore); //calling the function
        } else {
          console.log("Please enter a valid number between 0 and 100.");
      } 
  
    rline.close();


    })
  })
   
  //  rline.questio Enter your exam score, (please enter a valid number from 0 to 100): ", function(input) {
  //   rline.question(
  //     Grade(userName, score)
  //   });
  //   const userScore = parseInt(input2);
  //   const userName = input1.trim(); // Trim whitespace from the name

  //   Grade (userName, userScore)
  
  //   if (!isNaN(userScore) && userScore >= 0 && userScore <= 100) {
  //     Grade(userScore); //calling the function
  //   } else {
  //     console.log("Please enter a valid number between 0 and 100.");