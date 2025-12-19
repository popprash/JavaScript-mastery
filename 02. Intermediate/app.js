function multiply(a, b= 5){
    return a*b;
}
const r = multiply(2)
console.log(r)

//spread operators (ES6)--> shallow copy of the objects

const colors =["red","green", "yellow", "pink"]
const moreColors =["grey", "magenta"]
const allcolors = [...colors , ...moreColors, "some color"] // concate both the arrays of colors into one 

function giveMeColors(a, b, c , d){
    console.log(a)
    console.log(b)
    console.log(c)
    console.log(d)
}
giveMeColors(...colors) //... is the spread operator

//spread operator with objects

const obj1 = {x: 1, y: 2};
const obj2 = {z: 3};
const obj3 = {...obj1 , ...obj2} //concate both the obj1 and obj2 as well 

//rest operator (...) same things but works for defining a function paramater that has many values

//example (a variadic function in javascript)
function user(...userdata){
    console.log(userdata)
}
user("huxn", 8 , 90 , true , "footvall")

//DESTRUCTRING (arrays and objects)
//In ARRAYS the order of the variables matters but not the name given to the destructed varibles
//IN OBJECT it is the vice-versa

//arrays
const foo = [ "one ", "two", "three"]
const [one , two, three] = foo; // we distructured the array and named each respective elements as :> "one" ,"two", and "three"
console.log(one , two , three)

//example two with a function returning an array
function f(){
    return [1, 2 , 3]

}

let a , b;
[a, , b] = f();
console.log(a,b) //a --> 1 and b--> 3

//objects
const student ={
    nam :"Prash", 
    position :"first",
    rollNo: 21
}
const{nam ,position, rollNo} = student; //destructuring here 
console.log(nam ,position, rollNo);
//named destructring is also possible here in OBJECTS HERE
//EXAMPLE BELOW --->
const num = {x:3, y:89};
const{x:poilo, y:hoho} = num;
console.log(poilo, hoho)

//Destructing implenting on an nested object below -->
let options = {
    title: "john snow",
    items: ["item1", "item2"]
}

function showOPtions({
    //destructing the entire complexity into a very understandable manner
    title,
    width: w = 80,
    height: h = 100,
    items:[item1 , item2]
}){
    console.log(`${title} ${w} ${h}`)
    console.log(item1)
    console.log(item2)
}

showOPtions(options)

//Ternary Operatotr --> conditiion ? run this : else this

let password = 8 ;
function passwordChecker(a){
    return a ===8 ? `Strong Password` : "Too Weak "
}

const yuiu = passwordChecker(8);
console.log(yuiu)