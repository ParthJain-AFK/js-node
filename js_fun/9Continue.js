for (let i = 0; i < 10; i++ ) {
    if (i % 2 === 0) {
    continue;
    }
    console.log(i + ' for');
}

console.log('---------------------')

let i = 0;
while (i < 10) {
    i++;
    if (i % 2 !== 0) {
        continue;
    }
    console.log(i + ' while');
    
}

console.log('---------------------')

let j = 0;
do {
    j++
    if (j % 2 === 0){
        continue;
    }
    console.log(j + ' do while');
    
} while (j < 10);

console.log('---------------------')

let obj = {a: 0, b:1,c:2,d:3,e:4};
for (let key in obj){
    if (obj[key] % 2 === 0){
        continue;
    }
    console.log(obj[key] + ' FOR IN loop');
}

console.log('---------------------')

const ary = [1,2,3,4,5,6,7,8,9,0];
for (let elements of ary) {
    if (elements % 2 !== 0){
        continue;
    }
    console.log(elements + ' FOR OF loop');
}
console.log('---------------------')