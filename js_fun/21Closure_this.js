//closure

function outer() {
    let counter = 0 // accounced a var = to 0
    function inner() { // fun which isnt being called(run) at the moment but will increase the value to 1
        counter++
        console.log(counter);
    }
    inner() // inner funcion is being called so now the value is set to 1 
}

//outer() // 1 is outputed in terminal ****
//outer() // 1 is outputed in terminal ****

/**********************************/

function Outer() {
    let num = 0 // initialized num to 0
    function Inner() { // function which isnt being called(run) at the moment but will increase the value to 1
        num++
        console.log(num);
    }
    return Inner // the value of Inner is being retuned and the stroed in the Outer function
}

const fn = Outer(); // by setting the fn = outer we are setting the return value of Outer which in Inner function and inside the Inner function we are increasing the num from 0 to 1 so its now 1
// fn()
// fn()                              // we have already increased the value to 1 so calling it again is now increasing it by 1 so its now 2




















// currying**********************

function add(x,y,z){return x+y+z} 
// console.log(add(5,5,5));

function sum (a,b,c){return a+b+c}// a function which adds 3 values and returns the sum of them
function currying(Fn){ // main function
    return function addA(a){ // taking the input of a
        return function addB(b){ // taking b
            return function addC(c){ // taking c
                return Fn(a,b,c) // retuning the main function with the arry of a,b,c
            }
        }
    }
}
const curryingSUM = currying(sum) // calling the curring function and the using sum function as what to do with the values
// console.log(curryingSUM(2)(10)(10));

const add2 = curryingSUM(2)
const add3 = add2(5)
const add5 = add3(5)
// console.log(add5);






















// this***********
// top is highest priority then bottom is the lowest priority
// 1-new binding
// 2-explict binding
// 3-implict bindind
// 4-default binding


// function myName(name){
//     console.log(`mu name is ${name}`);
//     }
// myName('alright')

// implicting binding

const person = {
    name: 'parth',
    hisName: function(){
        console.log(`my name is ${this.name}`);
    }
}
// what is happing here is line 64 a object is created. an property called name is stablised with default value. a function is created and inside that this.name is being called 
person.hisName() 
// here we are calling function called hisName which is inside the object person 'person.hisName' here this.name eqals to this = person . hisName = name 
// left side is where word this is pointing to look for the key 'name' which is indie the hisName

//explited binding

function sayMYname(){
    console.log(`what's my name.. yes its ${this.name}`);
} // here we have created new function 
sayMYname.call(person) // we called this function and told it to find the key name in the function person so 'this' is ponting person

// new binding

function human(title){
    this.title = title
}
const hum1 = new human('batman')
const hum2 = new human('flash')

// default binding
globalThis.idk = "i don't care"
function def(){
    console.log(`look ${this.idk} what ever you are on abt`); 
}
def()