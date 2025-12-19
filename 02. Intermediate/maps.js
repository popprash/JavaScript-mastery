const map = new Map();

const keyOne = "string";
const keyTwo = {};
const keyThree = function (){}

map.set(keyOne, "value 1")
map.set(keyTwo, "value 2 ")
map.set(keyThree, "value 3 ")
console.log(map)
map.keys()
map.values()
map.delete(keyTwo)
map.size //property not method

map.get(keyOne) // returns the value of the keyone from the map 

//iterating over the map 
for(let [key, value] of map){
    console.log(key , value)
}