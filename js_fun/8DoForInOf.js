// let i = 0;
// do {
//       console.log (i);
//     i++
// } while (i <= 5); // this is condition in do while loop and this loop will happen at least once's


// //==================================================================================================


//  const object = {
//     name: 'parth',
//     age: 20,
//     gender: 'male'
// };
// // in
// for (const info in object){
//     console.log(object[info]);
// }; // for objects

// //=========================================================

// let arry = [1,2,3,4,5];
// // of
// for (let emllements of arry) {
//     console.log(emllements); // get the value on the index
//     console.log(arry); // get the whole arrys total of times x (x  = index in the arrays)
// } 
//=========================================================

let numbers = [11,12,13,14,15];
//forEach
numbers.forEach((num , index) => console.log(`this is value ${num} this is index ${index}`));
// this is an arrow and forEach method 