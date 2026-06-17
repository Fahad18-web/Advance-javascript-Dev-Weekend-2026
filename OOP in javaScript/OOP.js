// Before 2015 Javascript was a prototype-based language

// OOP is programming paradim means your way to write code 

// object literal

// const users = {
//     username: 'fahad',
//     userId: 4,
//     course: 'Full Stack AI Engineer',

//     findUser: () => {
//         console.log('User is found');

//     }

// }


// console.log(users.findUser());
// console.log(users.username);
// console.log(users.userId);
// console.log(users.course);

// jab bhi current context ki bat hogi use .this Keyword 
// jab bhi apko values ko overwrite hone se bachana hai tou  use new keyword ye keyword apko har bar new instance de ga
// production mei ye good practice samjhi jati hai clean code likhne ki

function users (username,isLoggedIn,status) {
      this.username = username;
      this.isLoggedIn= isLoggedIn;
      this.status = status;

      return this;
}


// agar ap new keyword ke bager values print karwao ge tou values overwrite hongi jo ke bht bad practice hai 
// so remeber always use (new) keyword for new instance
// production mein class aur constructor keywords se clean code llikha jata hai 
// constructor khud ka reference deta hai 
let Userone = new users('Fahad', 'true' , 'active')
let UserTwo = new users('Ahmad', 'false' , 'not active')
console.log(Userone);
console.log(UserTwo);



