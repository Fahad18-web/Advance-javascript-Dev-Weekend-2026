// static ksi function ya mathod ke sath use karo tou wo function sirf usi ke instance mei accessable hota hai ya phr context kahlo 


class Users {
    constructor(username,emial,password){
    this.username = username
    this.emial = emial
    this.password =password

    }

    encryptPass(){
        console.log(`the password is ${this.password}abc`);
        
    }

    upperCase(){
        console.log(`the user name is now in uppercase:${this.username.toUpperCase()}`);
        
    }
}

const UserOne = new Users('fahad', 'fahad@gmail', 123)

console.log(UserOne.encryptPass());
console.log(UserOne.upperCase());


class Mentor extends Users {
  constructor(username,emial,password){
   super(username)
   this.emial = emial
   this.password = password
  }
  AssignTask(){
    console.log(`the mentor assigned task to ${this.username}`);
    
  }
}

const extendedClass = new Mentor('Fahad',"faha@gmail.com", 123)

extendedClass.AssignTask()



class newUser {
    constructor(username){
    this.username = username
    }

       userID(){
         let uID
       return uID = 123
    }
}

const userInfo = new newUser("Fahad")

console.log(userInfo.userID());
