let price = 5;
let hismoney = 5;

const purchase = price <= hismoney;
//console.log(!purchase);

if (purchase) {
    console.log('enjoy')
} else {
    console.log('nope')
}
//
//
let hour = 14;
if (hour >= 6 && hour <= 12)
    console.log("breakfast");
else if (hour > 12 && hour <= 14)
    console.log('lunch');
else 
    console.log('lunch');
//here we didnt use {} we ddint need them actually
//

let job = 'soft'
switch (job) {
    case 'soft':
        console.log('1');
    break;

    case 'designer':
        console.log('interface');
    break;

    case 'cloud':
        console.log ('2');
    break;

    default:
        console.log ('idk what u do');

}// use this instead of else if else when using === 

/* short cut for if else if -- */

const result = 0 ? 'tru' : 'fls';
console.log(result);

// this is the short cut to
let ans;
let maTh = 23 % 2;
if (maTh){
    console.log('tru');
} else  {
    console.log('fls');
} 

const hellow = math && console.log('hellow');
// this is the short cut to
if (maTh){console.log('hellow');}

const rup_2 = 'EUR' || 'USD';
console.log(rup_2);
// this is the short cut to
let currency;
if (!condition /*if the currency is not changed then*/){
    currency = 'USD';
}


