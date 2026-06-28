const numbers = [1,2,3,4,5,6,7,8,9,];
const middleNum = numbers.splice(1,1,12)//starting index is 1, number of deleation is 1 and 12 is the replacment of the delation
// console.log(`middleNum ${middleNum}`);
// console.log(numbers);


const lastNum = numbers.pop(); //this removes the value on the last index 
//console.log(`lastNum ${lastNum}`);
const firstNum = numbers.shift(); // this removes the value of the first index
//console.log(`firstNum ${firstNum}`);


const numA = [1,2,3];
const numB = [4,5,6];
const comNum = numA.concat(numB);// .concat means add or combie them to be one so ***.concat is the main arrya and (***) is the one being combine or added to the main arrya resulting in the new arry called comNum
//console.log(comNum);

  

// or we can use this 
let bothArry = [...numA,...numB]
// console.log(bothArry);
// we can do this too
let BothArry = [...numA,3.5,...numB,7]
// console.log(BothArry);

//reminder.. 
// let a = { value: 10, num: 11};
// let b = {...a}; we made a copy of a
// go to note page

//---------------------------------------------------------------------------------------------------

const en = [2,4,6,8,10];
const evens = en.every(en => en % 2 === 0);// checking if all the numbers are even
// console.log(evens);// so this will show true
const oneEN = [1,2,3,4,5,6,7,8,9,10];
const _oneEven = oneEN.some(oneEN => oneEN % 2 === 0);// checking if there is atleast one even number
// console.log(_oneEven);
const onlyEn = oneEN.filter(oneEN => oneEN %2 === 0);// filtering and removing all the odd numbers
// console.log(onlyEn);
const onlyOdd = oneEN.filter(oneEN => oneEN %2 !== 0);// filtering and removing all the even numbers
// console.log(onlyOdd);

const student = [
    {id: 1, _name: 'jay', _class: 'middle'},
    {id: 2, _name: 'Zonty', _class: 'high'},
    {id: 3, _name: 'Abhi', _class: 'middle'},
    {id: 4, _name: 'Ritikhi', _class:'senior'},
];

const Class_ = student.filter(student => student._class === 'middle');
// console.log(Class_);


