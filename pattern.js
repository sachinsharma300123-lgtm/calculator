// console.log("hello World")
// function pattern(num){
// if(num>=1){
// for(let i=1;i<=num;i++){
//     let pat=""
//     for(let j=1;j<=i;j++){
//         pat=pat+" @"
//     }
//     console.log(pat)
// }
// }
// }
// pattern(5);

function pattern(num){
if(num>=1){
for(let i=1;i<=num;i++){
    let pat=""
    for(let j=0;j<=num-i;j++){
        pat=pat+" @"
    }
    console.log(pat)
}
}
}
pattern(3)


// let row = "";
// function pattern(num){
//     if(num>=1){
//         for(let i=1; i<=num; i++){
//             for(let j=1; j<=(num-i); j++){
//                 row = row + " ";
//             }
//             for(let k=1; k<=i; k++){
//                 row = row + " @"
//             }
//             row = row + "\n"
//         }
//         console.log(row);
//     }
//     else{
//         console.log("Number is less than 1");        
//     }
// }
// pattern(5)




















// for(let i=0;i<5;i++){
//     let pat=""
//     for(let j=0;j<i;j++){
//         pat=pat+"*"
//     }
//     console.log(pat)
// }

// for(let i=1;i<=5;i++){
//     let pat=""
//     for(let j=0;j<=5-i;j++){
//         pat=pat+"*"
//     }
//     console.log(pat)
// }

// function add(){
// let arra=[1,2,3,4,5]
// for(let i=0;i<5;i++){

//     console.log(arra[i]+5)
// }
// }
// add()
// let arr5 = ["car","bus",""];
// let final = arr5.map(function(item, index, ar){
//     return item*5;
// })
// console.log(final)

// let str2=["hello","world"];
// let finalstr=str2.map(function(item,ind){
//     return item.split('');
// })
// console.log(finalstr[0])
// console.log(finalstr[1])





// let arr6=[1,2,3,4,5,6]
//  let add=arr6.map(function(item,index,ar){
//  return item+10
// })
// console.log(add)

// let arr18=[10,12,15,19,28,40]
//  let finalage=arr18.filter((age)=>{
//     return age>18   
// }
// )
// console.log(finalage)

// let arr20=[10,15,17,22,27,30]
//  let finalage=arr20.filter(function(personage){
//     return personage>18
// })
// console.log(finalage)
 
// let arr1=[10,12,16,23,40,50]
//  let finalage=arr1.filter(pat)
// function pat(personage){
//     return personage>18
// }
// console.log(finalage)

// let arr2=[10,12,16,23,40,50]
//  let finalage2=arr2.filter((personage)=>{
//      return personage>18
// }
// )
// console.log(finalage2)

// let arr1=[10,12,16,23,40,50]
//  let finalage=arr1.map(function(age){
//     if (age>=18){
//         return age
//     }
// })
// console.log(finalage)


// let gender=["male","male","female","male",172,202,150,188]
// let final=gender.filter((person)=>{
//     return person>"female"
// })
// console.log(final)

// let height=[172,202,150,188]
// let final1=height.filter(function(person1){
//     return person1>150
// })
// console.log(final1)

// let mass=[77,136,49,84]
// let final2=mass.filter(weight)
// function weight(person2){
//     return person2>49
// }
// console.log(final2)


// let arr1=[10,20,30,40,50]
//  let multiply=arr1.filter(function(value){
//     return value>19
// })
// console.log(multiply);


// -----------reduce------------


// let arr = 
// let final = arr.reduce((acc, curval)=>{
//     return acc + curval
// })
// console.log(final)

// let arr=[1, 2, 3, 4, 5]
//  let multiply=arr.reduce((accumulater,currentvalue)=>{
//     return accumulater*currentvalue
// })
// console.log(multiply)

// let final=arr.filter((value)=>{
//     return value<=50
// })
// let arr1=console.log(final)
// let add=arr1.reduce((accumulator,currentvalue)=>{
//     return accumulator+currentvalue
// })
// console.log(add)

// let arr=[10,20,30,40,50,60,70,80,90,100]
// let final = arr.filter((item)=>{
//     return item<=50
// })
// console.log(final);

// let reducedValue = final.reduce((accumulator,currentvalue)=>{
//         return accumulator+currentvalue
//     })

// console.log(reducedValue);

// let arr=[1,2,3,4,5,6,7,8,9,10]
// let num=arr.filter((odd)=>{
//      return odd%2!==0
// })
// console.log(num)

// let multiply=num.map(function(value){
//     return value*2
// })
// console.log(multiply)

// let reducedvalue=multiply.reduce((accumulator,currentvalue)=>{
//     return accumulator+currentvalue
// }
// )
// console.log(reducedvalue)

// let arr=[40,41,42,43,44,45,46,47,48,49,50]
// let num=arr.filter((even)=>{
//     return even%2==0
// })
// console.log(num)

// let multiply=num.map(function(digit){
//     return digit*5
// })
// console.log(multiply)

// let reducedvalue=multiply.reduce((accumulator,currentvalue)=>{
//     return accumulator+currentvalue
// })
// console.log(reducedvalue)



