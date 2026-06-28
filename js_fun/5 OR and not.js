// '||' : atlest one needs to be true for it to return as true

// '&&' both needs to be true for it to return as true

// '!' changes the boolean value or true and false . so if its true then it will return as false and if its false then it will return as true

// '??' same as '?' but here instead it checks wither one of the left side of '??' is null or undefined. if it then it will return what is right side of the '??' if its not then it will return whats of the left side of '??'


let age= 16;
let HAScar = true;
const canDrive = age >= 18 && HAScar;
//console.log(canDrive);
// &&

let iscloseONsundays = true;
const isShopOpen = !iscloseONsundays;
//console.log(isShopOpen);
// !

let a = null;
const result = a ?? false;
//console.log(result);
// ??
//down below is an example of ?? 
//let a = null;
//const detailofline22 = (a !== null && a !== undefined) ? a : false;

