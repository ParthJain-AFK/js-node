let a = { value: 10, num: 11};
let b = {...a};
// line 2 & 17 is one of the ways to copy the data of an object to another variable and make them two diffrent variables(object) 

b.value = 21;
b.num = 12;

console.log(b );
console.log(a );


console.log('=========');

let q = {name: 'parth', age: 20};
let w = {};
// by using {} we make w an object and then left it empty
Object.assign(w , q);
//so that we can assign or copy the data of q inside the w 
w.name = 'sejal';
w.age = 22;

console.log(q );
console.log(w );