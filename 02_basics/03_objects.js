// singleton
// Object.create

// object literals

const sym1 =Symbol("key1");

const JsUsers = {
    name:"Ashutosh",
    age: 20,
    location: "Uttar pradesh",
    isLoggedIn: false,
    sym1:Symbol("key1")
}

// console.log(JsUsers.name);
// console.log(JsUsers["name"]);
// console.log(JsUsers["sym1"]);
// console.log(typeof sym1);

JsUsers.location = "Delhi"
//console.log(JsUsers["location"]);
//Object.freeze(JsUsers)
JsUsers["location"] = "Mp"
//console.log(JsUsers);

JsUsers.greeting = function(){
    console.log("Hello js users");
}
console.log(JsUsers.greeting());