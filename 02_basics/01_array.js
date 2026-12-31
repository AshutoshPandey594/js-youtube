// Array

const myArr = [0,1,2,3,4,5]

//const myarr = new Array(1,2,3,4,5)
//console.log(myArr[2]);

// myArr.push(8);
// console.log(myArr[6]);

// myArr.pop();
// console.log(myArr[5]);

myArr.unshift(9);

//console.log(myArr.includes(9));

const newArr = myArr.join();
//console.log(newArr);

console.log("A ", myArr);
console.log(myArr.slice(1,3));

console.log("B ", myArr);
console.log(myArr.splice(1,4));
console.log(myArr);


