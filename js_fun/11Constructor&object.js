 const person = {
     name: 'parth',
 };

 //console.log(person);

person.age = 20;

 // console.log(person);

person['gender'] = 'male';

 // console.log(person);

delete person['gender'];

//console.log(person);

person.place = function(country){
    console.log('india')
};
person.place();


// console.log(person);

console.log('===========================');


function Programer (name){
    this.name = name;   
    this.whitecode = function(){
         console.log('code in JS')
     }
}
 console.log( Programer.length);// you know what length is right?

// console.log(Programer.constructor);

console.log('-------------');

const Programmer = new Function('name', `this.name = name; 
    this.writecode = function() {
        console.log("code in JS");
        }`
    );

const newProgrammer = new Programmer('parth');

newProgrammer.writecode();