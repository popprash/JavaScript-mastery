//SETS only holds singular value to the data 
//if multiple same values exists only one is considered
const myset = new Set();

//adding elements
myset.add("apple")
myset.add("banana")
myset.add("orange")
myset.add("apple")

console.log(myset)

//Operations 
myset.has("banana") // true
myset.delete("banana") // removes the element from the set
// myset.clear() ---> clears the entire set


//symbol in javascript
//A Symbol is a unique and immutable value used as an object property key.
//Even if two symbols look the same, they are NEVER equal.


let a = Symbol('nam');
let b = Symbol('nam')
console.log(a===b) //false even if it has the same value

//usecase
const user = {
  name: "Prashant",
  [Symbol("id")]: 123
};

//another usecase
const userId = Symbol("userId");

const userdata = {
  name: "Prashant",
  [userId]: 101
};

//They don’t show up in loops and They don’t show in Object.keys()