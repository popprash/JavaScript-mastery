let fruit = "banana";
switch(fruit){
    case "banana":
        console.log("Banana is fucking good!")
        break;
    case "orange":
        console.log("I am no a fan of orange.")
        break;
    case "Apple":{
        console.log("How you like them apples?")
        break;
    }
    default:
        console.log("I have never heard of that fruit homie , you may be mistaken")
}
// Arrays question

const favSingers = ['arijit', 'papop', 'zubeen']
console.log(favSingers[0])
const favNumbers = [1, 2, 3, 4]
const mixedArray = ["meandi", [1, 2], 123, true];

for (let i = 0; i < mixedArray.length; i++) {

  if (Array.isArray(mixedArray[i])) {
    // if the element is an array, loop through it
    for (let j = 0; j < mixedArray[i].length; j++) {
      console.log(mixedArray[i][j]);
    }
  } else {
    console.log(mixedArray[i]);
  }

}

