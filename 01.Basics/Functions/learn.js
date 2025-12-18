//function declaration

function greet(){
    console.log("Hello Guys , How are you all doing?");
}

//calling the function
greet();

//function with parameter
function sayHello(name){
    console.log(`Hello ${name}`)
}
sayHello("prash") // Output --> Hello prash

//function expression
const greetings = function (user){
    console.log(`hello ${user}`)
}
greetings('john') // recommended way of using functions this way !!!


//callback function --> when we provide function as an argument to other function is known as callback function.
function namaste(nam , cb){
    console.log(`Hello ${nam}`);
    cb();
}
function cb(){
    console.log(' I AM CALLBACK FUNCTION ')
}
namaste("prash", cb)

//JSON.stringfy(obj) --> converts normal object to JSON format
//JSON.parse(object) ---> converts json object to normal object