const User = {
    username:"Ashutosh",
    price:999,

    welcomeMessage: function(){
        console.log(`${this.username}, welcome to website`);
    }
}

// User.welcomeMessage()
// User.username="sam"
// User.welcomeMessage()

function chai(){
    let username = "Ashutosh"
    
}
//  console.log(this.username);

// arrow function

// const addTwo = (num1, num2) => {
//     return num1+num2
// }

//console.log(addTwo(3,4));

const addTwo = (num1, num2) => (num1 + num2)

console.log(addTwo(3,4));

