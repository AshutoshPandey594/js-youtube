const marvel_Heros = ["thor", "ironman", "spiderman"]
const dc_heros = ["superman", "batman", "flash"]

// marvel_Heros.push(dc_heros);
// console.log(marvel_Heros);

//const all_heros = marvel_Heros.concat(dc_heros);
//console.log(all_heros);

//console.log(...marvel_Heros, ...dc_heros);

const all_new_heros = [...marvel_Heros, ...dc_heros]
//console.log(all_new_heros);

console.log(Array.isArray("Ashutosh"));
console.log(Array.from("Ashutosh"));
console.log(Array.from({name: "Ashutosh"})) // interesting
