let data=[10,20,30,40,40]

let result = data.filter(function(value){
    return value>=30
})
console.log(result)

console.log("_".repeat(80))

let data1= [
    {'name': 'jatin','id':101 ,'salary':1000},
    {'name': 'uday','id':201 ,'salary':2000},
    {'name': 'lalit','id':301 ,'salary':700},
    {'name': 'mohan','id':401 ,'salary':400}
]

let result1=data1.filter(function(user){
    //return user.salary>=700
    //  return user.name=='jatin'
    return user.id ==201

})
console.log(result1)

console.log("_".repeat(80))
console.log("_".repeat(40)+"find" + "_".repeat(40))
let ans= data1.find(function(user){
    //return user.id===101
    return user.id===105
})
console.log(ans)

console.log("_".repeat(40)+"findidex"+"_".repeat(40))

let index = data1.findIndex(function(user){
    return user.id===302

})

console.log(index)
