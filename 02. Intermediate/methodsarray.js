// for in loops are used for objects to iterate over them and get access to each individual key at each iteration

let person ={
    nam: "Prashant",
    age: 21,
    gender: "male",
}

for (let keys in person){
    console.log(keys , person[keys])
}

//for of loops ---> also works in the same way as for it , but it can perform on strings and arrays aswell


//FOREACH METHOD ---> It alters the original array values and returned the changed array as an output


const arr = ['red', 'blue', 'green', 'purple']
arr.forEach((colr) => console.log(colr))

//for each
const words =['hello', 'bird' , 'table', 'golfball', 'help the child']
words.forEach((word ,index, array) => {
    arr[index] = word[0].toUpperCase()+ word.substring(1);
})
console.log(words)

//exercise
const numbers = [1, 2, 3, 4, 5];
let sum = 0;
function addder(number){
    sum+= number;
    return sum 
}
numbers.forEach(addder)
console.log(sum)

//map() methods creates a new array from the prior array
const doubleNUm = numbers.map(num => num*2)

const multiplyby10double = doubleNUm.map(num => 10* num);
console.log(multiplyby10double)

//checking adults exercise

const ages = [32, 33, 16 , 40]
function checkAdults(age){
    return age>=18;

}
//filter method help filtering the array 
const res = ages.filter(checkAdults)
console.log(res)

//find() method finds the asked element fromm the array (present or not)
//only gives the first element if many are presnt in it 


const peoples =['alex', 'johran', 'Timsina']
//every() method checks for every element from the array --> returns true if every element satisfy the condition as mentioned (similar like the logical and operator)
const everymethodvar = peoples.every((people) => people.length > 2 )
console.log(everymethodvar) //returns true 

//some() -->
const somemethodcheck = peoples.some((people) => people.length === 7 )
console.log(somemethodcheck) // returns true if one element satisfyy the condition 


//reduce() method helps doing mathematical operations to an array and get the output as a variable ---> it does not change the array but make a shallow copy

const nummm = [1, 2, 3, 4, 5]
const sumation = nummm.reduce((p , c )=>{
    return p + c;
    //ALGORITHM
    //0 + 1
    //1 + 2
    //3 + 3
    //6 + 4
    //10 + 5 
    //15 (Output)
},0)
console.log(sumation)

//reduce bestcase usage
const wordss = [
  "banana",
  "orange",
  "banana",
  "apple",
  "orange",
  "apple",
  "grape"
];

const wordFrequency = wordss.reduce((frequencyMap, word) => {
  frequencyMap[word] = (frequencyMap[word] || 0) + 1;
  return frequencyMap;
},{});

console.log(wordFrequency);
