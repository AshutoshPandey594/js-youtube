 //     Primitive 

 // 7 types : String , Number, Boolean, null, undefined,, Symbols,Bigint

 
 const id = Symbol('123')
 const anotherId = Symbol('123')
 //console.log(id === anotherId);


 // Reference (Non Primitive)

 // Array, Objects, Functions

const score = ["doom", "ironman", "fury"]
let myObj = {
    name:"ashu",
    age:22,
}

let fun1=function(){

}

// +++++++++++++++++++++++++++++++++

// stack (Primitive), Heap(Non-Primitive)

let myYoutubename = "ashu"
let anothername ="chaiaurcode"

let userOne = {
    email : "ahu@gamil.com"
}

let userTwo = userOne

userTwo.email = "ashu@gmail.com"

console.log(userOne.email);
console.log(userTwo.email);




