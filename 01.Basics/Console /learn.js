// alert(" help i am under the water please help me ");

//console is a object that has many function and properties
console.log("hi")
console.log(2+2);

console.warn("this is a warning");
console.error("hihih")
console.table({name : "huxn", age: 20}) // makes a visual talble representation here
console.clear(); // clears the console
console.log("hehe , new mess here")

// ----> after these lines , everything written is a comment ( that are ignored in the console , the compiler ignores it )

//variable structure 
//(reserved keyword) (var name) = (value)
//var , let , const

//BOOleans ---> true, false
//falsy values ----> false , null , undefined , 0 , -0 , NaN, '' "" ``
//truthy values ---> all others values excluding the above falsy values

//comaprison operators
//-> Relational operators (< , > , <=, >= ,!==)
console.log(10>10)//example
// -> Equality Operators
// === (strict equality checks type+value)
// !=== (strict non-equality)
//== (loose)
// !==(loose)
//-> Logical operators

//Strings (values are declared inside "" or '' or ``)
//with strings you can perform various operations 
let firstname = "Prashant"
let another = `hihihi`
let fullName = firstname.concat(another) //concatenation can be done or using the + operator as well
firstname.length //length can be accessed as well
firstname.toUpperCase() // converts the entire stirng to uppercase 
firstname.toLowerCase() // converts the entire string to lowercase
//slice method (return a section of the string )
"boiphu".slice(0 , 3) // boi , last index is ignored

//split & join 
//split turns the string to array of each elemets 
// join converts the array back to string
firstname.split("").join("")
//includes , Trim() , etc


//TYPE CONVERSION IN JS
let money = 50;
let strmny = "50";
strmny = parseInt(strmny); // the string is changed back to the integer value
strmny = Number(strmny); // Number is a constructor function , also works this way
strmny = +strmny; // this also works fine while converting

money = money.toString(); //way 1 to convert number to string value
money = String(money); // way 2 of converting number to string value using the constructor functionnn
console.log(typeof money ,typeof(strmny))