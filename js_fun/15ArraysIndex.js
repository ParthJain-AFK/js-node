const arry = [1,2,3,4,5,6,7,8,10];

arry.push(4); // adds the number at last 
// console.log(arry)

// console.log('=============1');

arry.unshift(-1,0) // adds the number at the start
// console.log(arry);

// console.log('=============2');

arry.splice(3,1,1.1) // 3 is the index we want to proform this on, 1 is how many do we want delete(from 3indx to X index ) 1 = we want to delet 1 value , 1.1 is what we want to replace or add on the 3index
// console.log(arry);

// console.log('=============4');

const idx = arry.indexOf(12);   // we are asking on which index value 4 is places
//console.log(idx)              //-1 is when we dont have the index of that value 

// console.log('=============5');

const idnx = arry.indexOf(10);
// console.log(arry[idnx])      // we are printing the index and not the value

//console.log('=============6');

const Lastidx = arry.lastIndexOf(4);
// console.log(Lastidx);        // asking on what index the 4 appears last time
//if we ask for a value which we dont have then we get undefined
// console.log('---------');


// +++++
const indexfo12 = arry.lastIndexOf(12);// we get -1 if we dont have 12 in the arry 
// console.log(indexfo12); 
// console.log(arry[indexfo12]); // we get undefined if we dont have 12 in the arry
const ifnot = indexfo12 == -1 ? 'we dont have 10' : indexfo12;
//  console.log(ifnot); // we are checking that if there is index of 12(meaning we have a valuue of 12 in one of the index in arry then) print -- if not then print == (-- : ==)
// use of IF 
if (arry.includes(5)){
    console.log(`${ifnot} ${arry[ifnot]}`)
}
// +++++

console.log('------------');








