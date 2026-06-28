 const xyz = (num1, num2) => {
    return num1 >= num2 ? num1 : num2;
}

console.log(xyz(5,4));

console.log('-------------------------')

const wasd = function  pdka(num1,num2){
     return num1 > num2 ? num1 : num2
 }
 console.log(wasd(5,4));

console.log('-------------------------')
 
for (i = 0; i <= 20; i++){
     if (i % 3 ==  0 && i % 5 == 0)
         console.log('FizzBuzz');
      else if (i % 3 == 0)
         console.log('fizz');
      else if (i % 5 == 0)
         console.log('Buzz');
      else 
         console.log(i);
}

console.log('-------------------------')

function num(arrays){
    for (const exy of arrays){
        if (exy % 2 === 0)
            console.log(exy) 
    }
    
    console.log('-------------------------')
    
    for (const wtf of arrays){
        if (wtf % 2 != 0)
            console.log (wtf)
    }
       
}   

num([1,2,3,4,5,6,7,8,9]);
