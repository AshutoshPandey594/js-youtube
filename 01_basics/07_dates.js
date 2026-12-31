// Dates

let myDate = new Date()
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(typeof myDate);

//let myCreatedDate = new Date(2026, 11, 29)
let myCreatedDate = new Date("2026-03-11");
//console.log(myCreatedDate.toDateString());

let myTimeStamp = Date.now()
// console.log(myTimeStamp);
//console.log(Math.floor(Date.now()/1000));


let newDate = new Date();
// console.log(newDate.getDay());
// console.log(newDate.getHours());
// console.log(newDate.getMonth()+1);

newDate.toLocaleString('default', {
    weekday:"long"
})



 