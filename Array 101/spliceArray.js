//Splice we used to remove, replaces or insert in place , return remocved items
//Three behaviors in one method :- remove, insert , replace 

let number = [10,20,30,40,50]
//splice ---> 3 operations
//remove , insert and replace

//remove operation
let result =number.splice(1,3)
console.log(result)
console.log(number)

//inseration operation
let ans = number.splice(0,0,44,33,11,23)
console.log(ans)
console.log(number)

//replace operation

let data= number.splice(0,1,100)
console.log(data)
console.log(number)