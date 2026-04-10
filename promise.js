let myPromise =  new Promise((resolve, reject) => {
    let a = 5;
    if (a>10) {
        resolve('Success: a is greater than 10');
    } else {
        reject('Error:a is not greater than 10');
        
    }
 })
  myPromise
  .then((message) =>{
    console.log(message)
  })
  .catch((Error) =>{
    console.log(Error)
  });

  let ofAge = new Promise((resolve, reject) => { 
    let bee = 16
    if (bee>18) {
        resolve('bee is already a matured lady')
    }else if (bee>=18) {
        resolve('bee is of age')
    }else{
        reject('bee is not of age')
    }
  })

  ofAge
  .then((answer) =>{
    console.log(answer)
  })
  .catch((Error) =>{
    console.log(Error)
  });