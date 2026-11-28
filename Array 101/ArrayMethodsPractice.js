let names =[`katrina`,`alia`,`deepika`]
console.log(names.length)
console.log(names["0"])
console.log(names["3"])

console.log("_".repeat(40))
//if you want to add value in array then use Push method
let len =names.push(`Ranbir`)
console.log(names)
console.log(len)
console.log(names["3"])
console.log("_".repeat(40))
names["4"]=`Jatin`
console.log(names)
console.log(names.length)

names["7"]="Raj"
//let len1= names.push(`SRK`)
console.log(names)
console.log(names.length)

names["4"]=`Jateen`
console.log(names)
console.log(names.length)