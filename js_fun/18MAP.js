const num1 = [1,3,4,7,8,9];
const squaredN = num1.map(num => num * num);
// console.log(squaredN);
// console.log(num1);


const word = ['a','b', 'c', 'd','e']
const Upword = word.map(letter => letter.toUpperCase());
// console.log(Upword);
   

let student = [
    {id: 1, _name: 'jay', email: 'JAy@gamil.com'},
    {id: 1, _name: 'Vjay', email: 'VjAy@gamil.com'},
];
const updated = student.map(employe => ({
    ...employe,// we copyed the data becasue we want new info to be in lowercase only
    email: employe.email.toLowerCase(), // to upper case
    id: employe.id.toString() // to string so not a number any more but a string
}));
// console.log(updated);



//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
const num2 = [4,4,2,5,3,1,9,2];
let sum = 0;
for (const digit of num2) sum += digit;// sum = sum + digit
// console.log(sum);
const total0 = num2.reduce((accumulator, currentvalue/* both are name variables */) => {
    return accumulator + currentvalue} /* accu in instart is 0 and curr is num2[0] then its accu + curr after this is done*/    
    ,0 // this is the value of accumulator
);
const total1 = num2.reduce((accu, curr) => accu + curr);
// console.log(total1);
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~