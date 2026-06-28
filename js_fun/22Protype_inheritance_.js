// prototypal inheritance
function Person(Fn,Ln){
    this.firstName = Fn
    this.secondName =Ln
}

Person.prototype.Fullname = function(){
    return `${this.firstName} ${this.secondName}`
}

function superHero(Fn,Ln){
    // this = {}
    Person.call(this,Fn,Ln)
    this.isSuperhero = true
} 

superHero.prototype.fightCrime = function(){
    console.log('fight crime');    
}

superHero.prototype = Object.create(Person.prototype)

const BATMAN = new superHero('who is ','BATMAN')
superHero.prototype.constructor = superHero
console.log(BATMAN.Fullname());

// const P1 = new Person('bruce','lee')
// const P2 = new Person('bruce','wayne')

// console.log(P1.Fullname());
// console.log(P2.Fullname());

