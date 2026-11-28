//undefined :- JS ----> there is no value 
//JS---> null --> no value ------> Dev explicity

let user = null
console.log(user)
console.log(typeof user) //type of null is object

let userName
console.log(typeof userName)//type of undefined is undefined

console.log(user == userName)//loose equality !!(output is true)
console.log(user === userName)// strict equality ---> value + type (output is false)



