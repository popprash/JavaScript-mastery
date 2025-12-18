function myfunction(a, b) {
    return a* b;
}

const value = myfunction(2, 5)
console.log(value)

//2 Exercise
function showCallFunc (fn){
    let variable = 1230;
    fn(variable);
}
showCallFunc(function(vlue){
    console.log(vlue)
})

//SCOPES 
//THERE ARE TWO TYPES OF SCOPES IN JAVASCRIPT 
//GLOBAL VARIABLE : declared outside of a block 
//LOCAL VARIABLE :  declared inside of a block \

//method (function defined inside an Object )
function hi(){
    return `hi ${person.boi} you are ${person.age} years old`
}
const person = {
    boi : "prash",
    age: 12,
    hi
}
console.log(person.hi())