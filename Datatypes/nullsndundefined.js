let userName //Java script automatically assigns the default value ---> undefined !! No value

let person = {name : "Jatin"}
console.log(typeof person)
console.log(person.name)
//If an attribute is not present in the object !! JS gives undefined 
console.log(person.age)

console.log(`----------function-------------`)

function greet(personName){
    console.log(`Hello ........${personName}  How are you ???`)
}
greet()//IF you are not passing the value the parameter will take the value as undefined

let a =30;
let b =20;
console.log("sum of a and b is ${a + b}")
console.log("sum of a and b is {a + b}")
console.log(typeof a)
function add(a ,b){
    console.log(`sum of two number is ${a + b}`)
}
add()