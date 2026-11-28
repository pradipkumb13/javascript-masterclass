let names =['jatin','anu','rahul','raj']

// let results= names.map(function(value){
//        return value.toUpperCase()
// })
// console.log(results)
// console.log(names)


let results= names.map((value)=>value.toUpperCase())
console.log(results)
console.log(names)

//
console.log("_".repeat(40))

let numbers= [10,30,44,55]
let resultNumbers= numbers.map((value)=> value/2)
console.log(resultNumbers)
console.log(numbers)

let resultMutltipication= numbers.map((value) => value*2)
console.log(resultMutltipication)
console.log(numbers)