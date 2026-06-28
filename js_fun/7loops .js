let number = [1,2,3,4,5,6,7,8]

for (let idx = 0; idx < number.length; idx++){
    console.log(number[idx]); 
}

// for(let idx = 0 ; idx < number.length ; num++ )
//---- start-----condition TorF----- increase or decrease

// =====

let idnx = 0; 
while (idnx < number.length /* this is the condition */ ) {
    console.log(number[idnx])
    idnx++;
}

let sum = 0;
while (true) {
    console.log('a while loop');
    sum++;

    if (sum === /* '==' we can use this too */ 10)
        break;
}
