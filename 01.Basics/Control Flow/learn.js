//condition based approach 
//syntax for if else condition
//if(condition){do something}else if(cond){}else{}
//exercise
let password ;
if(password === 8){
    console.log("Welcomee..")
}else if(password <= 8){
    console.log("pasword is too short")
}else if(password >= 8){
    console.log("Too long password");
    console.log("Password should be 8 characters")
}else{
    console.log("Please provide a valid password")
}


//syntax for switch statements
// switch(expression){ case x : {}, case y : {}}

let x = 0
let text ;
switch(x){
    case 0 :
        text = "off"
        console.log(text);
        break; 
    case 1: 
        text = "on"
        console.log(text);
        break;
    default:
        text = "no value found";
        console.log(text)
}

// loops ---> 3 loops types--> for , while , do-while

