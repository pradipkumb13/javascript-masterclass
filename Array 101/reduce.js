let data =[10,20,30,40]

// let sum =0


// //we use 'in' in print index
// for(let number in data){
//     console.log(number)
// }

// //we use 'of to print
// for(let number1 of data){
//     console.log(number1)
//     sum = sum+number1
// }
// console.log(sum)

let result = data.reduce(function(accumulated,number){
    accumulated = accumulated+number
    return accumulated

},0)
console.log(result)

let result1 =data.reduce((accumulated,number)=>{
    return accumulated=accumulated+number
},0)

console.log(result1)