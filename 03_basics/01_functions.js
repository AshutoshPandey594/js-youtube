// function myName(){
//     console.log("A");
//     console.log("S");
//     console.log("H");
//     console.log("U");
// }

// myName()

// function addTwoNumbers(number1, number2){
//     const result =  number1+number2
//     return result
// }

// const x=addTwoNumbers(3,6)
// console.log(x);

 function loginUserMessage(username){
     return `${username} just logged in`
}

// const user1 =loginUserMessage("Ashutosh")
// console.log(user1);

function calculateCartPrice(...num1){
    return num1
}

//console.log(calculateCartPrice(200,400,500));

const user ={
    username: "Ashutosh",
    prices:199
}

function handleObject(anyObject){
    console.log(`username is ${anyObject.username} and price is ${anyObject.prices}`);
}

handleObject(user);
