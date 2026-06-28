// what is happing in the for in and for of loops
const obj = {
    [Symbol.iterator]: function(){
        let step = 0
        const iterator = {
            next: function(){
                step++
                if (step === 1){
                    return {value: 'hello', done: false}
                } else if (step === 2){
                    return {value:'world', done: false}
                }
                return {value: undefined, done: true}
            }
        }
        return iterator
    }
}
for (const word of obj){
    console.log(word);   
}

//--------------------------------------------------

function normalFunction(){
    console.log('1 - hellow');
    console.log('world');
}
normalFunction()

function* generatorFunction(){
    yield '2 - hellow'
    yield 'world'
}
const generatorObjcet = generatorFunction()
for (const word of generatorObjcet){
    console.log(word);   
}