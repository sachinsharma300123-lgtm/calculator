let box=[10,20,30,"rohit","pardeep","car"]
let len=box.length;
console.log(len)

let box1=[10,20,30,"rohit","pardeep"]
box1.pop();
console.log(box1)

let box2=[10,20,30,"pardeep","car"]
box2.push(100,"aman")
console.log(box2)

let box3=[10,30,"rohit","pardeep","car"]
box3.shift()
console.log(box3)

let box4=[10,20,30,"rohit","car"]
box4.unshift("train")
console.log(box4)

let box5=[10,20,40,"rohit","pardeep","car"]
let scope=box5.slice(0,-1)
console.log(scope)

let box6=[10,20,90,"rohit","pardeep","car"]
box6.splice(1,2, "Lemon", "Kiwi");
console.log(box6);

let arry_new=[23,212,9,628,22314];
function myfuction(value){
    console.log(value*2);
}
arry_new.map(myfuction);

function canvote(age){
    return age>=18;
}
let filtered=[24,33,16,40].filter(canvote);
console.log(filtered);


