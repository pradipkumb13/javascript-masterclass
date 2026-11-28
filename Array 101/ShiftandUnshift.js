let data =[10,20,30]
//Shift ()--> remove first element from array
let fElement= data.shift()
console.log(data)
console.log(fElement)

//unshift()---> add element at start of array
let newLength= data.unshift(100,200,300)
console.log(newLength)
console.log(data)


//include methods :- check element is present in array or not
let result=data.includes(200)
console.log(result)