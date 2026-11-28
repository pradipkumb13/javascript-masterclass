let data = [10,20,30]

//Join :- Join two array
console.log(data.join('/'))
console.log(data.join('?'))
console.log(data.join('P'))

//reverse
console.log("Before reverse:-"+data)
let data2 = data.reverse()

console.log("After reverse:-"+data2)

//Spread operator
let names =['raj','uday','deepak','mahesh']
let x = [...names].reverse()//deepk, uday and raj
console.log(x)
console.log(names)

//by using for loop
console.log("_".repeat(20))
let names1= ['prasad','kalyani','pradip']
let backup=[]
for (let index=0; index<names1.length;index++){
    backup[index]=names1[index]
}
console.log(backup)
console.log(names)