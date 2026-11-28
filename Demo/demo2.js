//for loop

const data =['jatin','uday', 'alia','deepika','raj']

for(let index=0;index<data.length;index++){
    console.log(data[index])
}

for(let username of data){ //simillar to For each loop in java [Array/String]
    console.log(username)

}

let user =`jatin`
 for(let character of user){
    console.log(character)
 }

 for (let index =0;index<user.length;index++){//normal for loop
    console.log(user[index])

 }

 for(let x in data){//you will get index value
    console.log(x)
 }

 let response= {username :'jatin', agr:35,city: 'Mumbai'}
 for(let data in response){//Index ---> Key
    console.log(data+ " "+response[data])
 }
 console.log(response.username)