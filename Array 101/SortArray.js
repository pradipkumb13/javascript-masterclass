let numberData = [1,2,10,21,100]
//numberData.sort()
//console.log(numberData)

//sort using without affecting orginal arrey

// let numberDataCopy =[...numberData].sort()
// console.log(numberData)
// console.log(numberDataCopy)

// sort array by using (a,b)(a-b)
//  numberData.sort(function(a,b){
//     return a-b;
//  })
//  console.log(numberData)

// numberData.sort((a,b)=> a-b);
// console.log(numberData)

//descending order :-
numberData.sort((a,b)=> b-a)
console.log(numberData)