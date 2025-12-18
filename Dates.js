const date = new Date();

const year = date.getFullYear();
const month = date.getMonth() + 1;
const day = date.getDay(); // this return indexes from 0 to 6 (sunday to sat)
const dayNum = date.getDate();
const hours = date.getHours();
const minutes = date.getMinutes();
const mili = date.getMilliseconds()

console.log(`${year}`)
console.log(`${month}`)
console.log(`${day} In INDEX`)
console.log(`${dayNum} In number date`)
console.log(`${hours}`)
console.log(`${minutes}`)
console.log(`${mili}`)

//DAtes format
console.log(date.toDateString())
console.log(date.toISOString())
console.log(date.toLocaleString())



//SETINTERVAL 
//SETTIMEOUT
const intervalId = setInterval(
    () => console.log(`This functiion will be executed every 2 seconds.`),
    2000
);

setTimeout(() => {
    clearInterval(intervalId)
    console.log("hi hi hi there , i know i am annoying")
    
}, 7000);