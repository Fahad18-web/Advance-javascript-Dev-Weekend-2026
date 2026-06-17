// javascript ka behaviour prototypal hai mtlab jo bhi javascript mei hai wo object hai aur uske sath apko ek prototype milta hai but wo hidden hota hai us prototype se ap ek object ko dosrey object se connect kar sakte ho
// ap jo bhi jis access karna chahte ho agar wo na mile tou javascript prototype ki madad se upar se upar matlab us chez ko child uske parent ya grandparent se dhond kar laye gi jab tak ke null return na hojaye 
// ab this keyword aur new keyword bhi prototype ki waja se hi milta hai aur javascript inheritence bhi usi prototype ki waja se arha hai 
// javascript kabhi haar nahi manti 
// object ka koi parent nahi hota uski value null hi milti hai
// Object.prototype use karke ap object ki top hirarchy ko access karte ho aur usme apni custom property inject karwa dete ho like Fahad har object mei available hai

// constructor function + prototype

function Person(name, age) {
  this.name = name;
  this.age = age;
}

Person.prototype.introduce = function () {
  console.log(`My name is ${this.name} and I am ${this.age} years old.`);
};

const p1 = new  Person("Fahad", 23);
const p2 = new Person("Ali", 25);

p1.introduce();
p2.introduce();


// prototype Inheritence old method

const teacher = {
  makevideo: true, 
}

const TeachingSupport = {
isAvailable: false,
}


const Task = {
makeAssignment: "js assignment",
__proto__ : TeachingSupport,
}

teacher.__proto__ = Task


// // new method

Object.setPrototypeOf( TeachingSupport, teacher)


// The problem hamein ek string ki true lenght find karni hai lekin ham bar bar har string ke liye hard coded values likhe ge jo time taken bhi hai aur memory bhi consume karta hai 

// The solution

// this keyword tell the current contenxt 

let myName  = 'Fahad           '
String.prototype.TrueLenght = function(){
    console.log(`${this}`);
    
    console.log(`the true value of my name is:${this.trim().length}`);
}

myName.TrueLenght()
"Qasim".TrueLenght()
"Hammad".TrueLenght()