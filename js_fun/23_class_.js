class person {
    constructor(fName,lName){
        this.firstName = fName
        this.lastname = lName
    }
    sayMYname(){
        return this.firstName + ' ' + this.lastname 
    }
}

const classP1 = new person ('b','w')
console.log(classP1.sayMYname());

class superHero extends person{
    constructor(fName,lName){
        super(fName,lName)
        this.isSuperHero = true
    }
    fightCrime(){
        console.log('fights');
        
    }
}
const batman = new superHero('bruce','wayne')
console.log(batman.sayMYname());
