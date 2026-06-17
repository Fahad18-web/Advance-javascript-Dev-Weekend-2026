const apiURL = 'https://api.github.com/users/Fahad18-web'

const xhr = new XMLHttpRequest();   /* jab bhi ham koi fresh object banaty hai tou new keyword use karte hain */
xhr.open('GET', apiURL)
xhr.onreadystatechange = function () {          /* onreadystatechange 1 function leta hai  */
    console.log(xhr.readyState);
    if (xhr.readyState === 4) {
        const data = JSON.parse(this.responseText)        /* this 1 prototype hai jo apko allow karta hai ke  ap kon se belonging feature ko access karna chahte ho ye phir current context ki bat kar rhe ho */
        console.log(data.avatar_url);            
    }
}
xhr.send()


// important note 

/* JSON.pars apke string data ko object mei convert karta hai mostly cases mei apke pas data string fromat mai ata hai */


