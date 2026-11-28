let emailAddress = `pradip.k1991@gmail.com`

//includes:- is going to check if substring is part of main string or not
console.log(emailAddress.includes(`@`))
console.log(emailAddress.includes(`.k1991`))

//indexOF :- give index of string
console.log(emailAddress.indexOf(`com`))

//startsWith
console.log(emailAddress.startsWith(`pradip`))

//endsWith 
console.log(emailAddress.endsWith(`com`))

//substring and slice()
let userName = emailAddress.slice(0,6)
console.log(userName)

let domain = emailAddress.slice(-8)
console.log(domain)

//substring (We can not pass negative index in substring)
let user_name = emailAddress.substring(0,5)
console.log(user_name)

//replacing:- replacing first occurance  
let rep =emailAddress.replace("pradip", "Kartik")
console.log(rep)

let rep1 = emailAddress.replace("i", "iI")
console.log(rep1)

// replacing all :- replace all occurance
let repall = emailAddress.replaceAll("p","k")
console.log(repall)