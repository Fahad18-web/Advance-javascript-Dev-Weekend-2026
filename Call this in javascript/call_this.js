// call this in javascript jab bhi ap child function mei parent function ki value ko access kare ge tou apko us function ke sath .call mathod use karn hoga with this parameter


function SetUsername (username) {
this.username = username
console. log("called");
}

function createUser (username, email, password) {
SetUsername.call(this, username)
this.emailemail = email
this.password = password
}
chai = new createUser("Fahad", "artificialai394@gmail.com", "1234")
console. log(chai);