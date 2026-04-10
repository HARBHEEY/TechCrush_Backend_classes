const readline = require('readline');

// const rl2 = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout
// });

// function hauntedHouse(choice, hasMagicSword) {
//   switch (choice) {
//     case "run":
//       console.log("You escape safely!");
//       break;
//     case "fight":
//       if (hasMagicSword) {
//         console.log("You defeat the ghost!");
//       } else {
//         console.log("The ghost scares you away!");
//       }
//       break;
//     case "befriend":
//       console.log("The ghost smiles and becomes your friend!");
//       break;
//     default:
//       console.log("That's not a valid choice in this haunted house!")
//       console.log('Please type choice in lower case')
//       ;
//   }
// }

// // Ask for the player's choice
// rl2.question("You're in a haunted house. Do you 'run', 'fight', or 'befriend' the ghost? ", function(choice) {
//   if (choice === "fight") {
//     rl2.question("Do you have a magic sword? (yes/no): ", function(answer) {
//       const hasMagicSword = answer=== "yes";
//       hauntedHouse(choice, hasMagicSword);
//       rl2.close();
//     });
//   } else {
//     hauntedHouse(choice, false);
//     rl2.close();
//   }
// });

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})
function askQuestion(Questiontext){
  return new Promise((resolve, reject) => {
    rl.question(Questiontext, (input) =>{
      resolve(input.trim().toLowerCase());
    })
   })
}

async function hauntedHouseGame() {
  while(true){
    const choice = await askQuestion('you enter a haunted house and face a ghost?\n what do you do?\n Run away (type: run)\n fight(type :fight)\n befriend (type:befriend)',)

    if (choice==='run') {
      console.log('You escaped safely');
      break;
    }else if (choice=== 'fight') {
      const hasMagicSword =await askQuestion('Do you have a magic sword yes/no:')
        if (hasMagicSword ==='yes') {
         console.log('you defeat the ghost') 
        }else{
          console.log('The ghost scares you away')
        }
        break;
    }else if (choice=== 'befriend') {
      console.log('The ghost smiles and becomes your friend')
      break;
    }else{
      console.log('Thats not a valid choice in this hunted house')
    }
  }
  rl.close();
}
hauntedHouseGame();