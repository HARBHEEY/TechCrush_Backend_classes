let Member = new Promise((resolve, reject) => {
    let nyscCorper = false

    if( nyscCorper) {
        resolve('Success: You are eligible to serve');
    }else {
        reject('Error:You need to be a graduate');
    }
 })

 async function fetchData() {
    try {
        let result = await Member;
    console.log(result)
    } catch (error) {
        console.log(error)
    }
    
 }
 fetchData()
