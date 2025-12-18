const numarr = [1, 2, 3 , 4 , 5]
for(let i = 0 ; i< numarr.length ;i++){
    //Accesssing elements from the array
    console.log(numarr[i])
}
const nestArr = ["one", ["two", "three"], 1 , true , false]
console.log(nestArr[1][1]) //Output: three

const fruits =["apple", "mango", "orange", "promegranate", "grapefruit"]
const moreFruits =["kela", "aap", "nimbu"]

fruits.push("banana") // adds element to the end of the array

fruits.pop(); // removes the last element (banana) from the array

fruits.shift() // removes the first element (apple)

fruits.unshift("holyfruit") // add to the begining of the array

const totalFruits = fruits.concat(moreFruits); //adds both the array together and sums up

console.log(fruits.includes("orange")) // returns true in this case

//join("-") (converts to sring)
//.reverse()  --> reverses the array
//.slice(start , end ) ---> returns the slice of the array last value is excluded 
//.sort() ---> sort array of values number in increasing order 

