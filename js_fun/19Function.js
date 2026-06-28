// hoisting is basicall when computer reads the code(comple what is written and in what order.) it starts reading from line 1 then 2 then 3 and so on
// sayhi();                 // this is working becasue sayhi function has already been hoisted
// console.log(yup());      //not working / error becasuer there is not yup function as of now
// console.log(helloWorld); //not working / error becasuer there is not helloWorld function as of now

function sayhi(){           //this is Function Declaration meaning it is complied(read) before the code runs
    console.log('hi');
};                          // or u can say this code in moved at the top of the code so it can be used anywhere we want(line 2)

let yup = function(){       // this is Anonymous Function which in stored in a variable so it works like it
    console.log('yup')
};                          // we can't call a variable until assine or declar it in the code first after that we can call it

let helloWorld = function hello(){          // this is Named Function Expression good for debugging 
    console.log('hellow world');
};

// sayhi();
// console.log(yup());
// console.log(helloWorld);

//-------------------------------------------------------------------------------------------------------

function multi (num1 , num2){
    let i = 1;
    for (const num of arguments)
        // num is the name/number of the key/index in array 
        // arguments is an inbuilt function
        i = i*num; // i *= num 
        
    return i;}
// console.log(multi(2,2,4,));

//-------------------------------------------------------------------------------------------------------

function multis (...arg){
    return arg.reduce((accu , curr) => accu * curr, 1);
}
// console.log(multis(1,2,3,4));             // 1*2*3*4

function multiply(multiplier , ...numberss){
    return numberss.map(_into2 => _into2 * multiplier)
}
// console.log(multiply(2 , 1,2,3,4));       //2*1,2*2,2*3,2*4

//-------------------------------------------------------------------------------------------------------

function coder (_human,lang='JS',tool='VS'){ // we didnt give _human any default value so its undefined & mendotory to give
    console.log(`${_human} code writen in ${lang} using ${tool}`);
};
// coder('yes'); 
// coder('yes','HTML');
// coder('yes','python', 'PyCharm');


//-------------------------------------------------------------------------------------------------------
