const name = "ashutosh"
const repoCount = 40

 // console.log(name + repoCount + " Value");  -> not good way for concatination

//console.log("Hello my name is ${name} and my repoo Count is ${repoCount}");

const gameName = new String("ashuhdfc")

// console.log(gameName[3]);
// console.log(gameName.length);
// console.log(gameName.toUpperCase());
//console.log(gameName.charAt('3'));
//console.log(gameName.indexOf('d'));


const substr = gameName.substring(0,4)
//console.log(substr);

const anotherString = gameName.slice(-8,4)
//console.log(anotherString);

const url = "https://ashutosh.com/ashu%20pandey"

console.log(url.replace('%20','%90'))
