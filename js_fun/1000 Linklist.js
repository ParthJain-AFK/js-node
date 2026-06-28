class node {
    constructor(value) {
        this.value = value
        this.next = null
    }
}

class linkedList {
    constructor(){
        this.head = null
        this.size = 0
    }
    isEmpty (){
        return this.size === 0
    }
    getSize(){
        return this.size
    }
}
const list = new linkedList();
console.log(`list isEmpty ${list.isEmpty()}` )
console.log(`List size ${list.getSize()}`);

console.log('list isEmpty ' , list.isEmpty ) // we didnt use () here
console.log('List size ' , list.getSize);