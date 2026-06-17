const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    let error = false;

    if (!error) {
      resolve({ username: "fahad", password: "123", email: "fahad@gmail.com" });
    } else {
      reject("Error: something went wrong");
    }
  }, 1000);
});

myPromise
  .then((user) => {
    console.log(user);
    return user;
  })
  .then((user) => {
    console.log(user.username);
    console.log(user.email);
    console.log(user.password);
  })
  .catch((error) => {
    console.log(error);
  });


//  let MyApi = 'https://api.github.com/users/Fahad18-web'
 

async function MyGithub() {
    try {
        const respose =  await  fetch ('https://api.github.com/users/Fahad18-web')
        const data = await respose.json()
        console.log(data.username);
        
    } catch (error) {
        console.log('Somthing is wrong',error);
        
    }
    
}

MyGithub();

fetch('https://api.github.com/users/Fahad18-web')
.then((respose)=>{
  const data = respose.json()
  return data
})
.catch((error)=>{
    console.log("The Api is failed to fetch", error);
    
})