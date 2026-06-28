const num = [1,2,3];
const joineds = num.join(''); 
//  console.log(joineds); // returns 123

//---

const st = '123456';
const ap = st.split('');
// console.log(ap); //returns [1,2,3,4,5,6]

//---

const NUM = [1,21,4,3,5,6];
let rev = NUM.reverse(); //reverses the array like [6,5,3,4,21,1]
// console.log(rev);

const order = NUM.sort((a,b) => a - b);// make number [1,3,4,5,6,21]
console.log(order);

//---

const title = 'THIS IS aA tiTle of tHe GAME';
const lowerCase = title.toLowerCase(); // make string lower case
const parts = lowerCase.split(' ');//devides string into an arra like[this,is,a,etc..]based on the input we give in ('-here-')
const urlS = parts.join('-');// join them like <this-is-an-title-etc..>
// console.log(urlS);

// another & better way to do this 
const main = title
              .toLocaleLowerCase()
              .split(' ')
              .join('=');
// // console.log(main);




