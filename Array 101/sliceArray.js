let names =['jatin','anu','rahul']
console.log(names)

let result = names.slice(0,2)
console.log(result)
console.log(names)

result = names.slice(-1)
console.log(result)

result = names.slice(0) //if pass 0 it will print whole array copy ! no slicing happen
console.log(result)