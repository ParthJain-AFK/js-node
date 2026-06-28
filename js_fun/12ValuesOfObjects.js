const dog = {
    name: 'max',
    age: 5,
    color: 'gold'
};
// for (const keys in dog){
//     console.log(dog[keys]);
//     };
// console.log('=======================1');
// we can do this line6 or line11 this
const keys = Object.keys(dog);
// console.log(keys);

// // this is to print keys of the object(dog) the keys means the placeholder so think of name as a key which holdplace for the name of an perosn or a animal so name is a key

// console.log('=======================2');

const values = Object.values(dog);
// console.log(values);
// values whate what we store in variables

// console.log('=======================3');

const entries = Object.entries(dog);
// console.log(entries);
// // entries are keys and values each entries have a key and a value like a: 1. a is key and 1 is value and [a , 1] is entries

// console.log('========================4');

for (const key of Object.keys(dog)){
    console.log(key);  
}
console.log('-----------------1');
for (const value of Object.values(dog)){
    console.log(value)
}
console.log('-----------------2');
for (const entry of Object.entries(dog)){
    console.log(entry)

}
