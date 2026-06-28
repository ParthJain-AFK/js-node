function human () {
    return {
        name: 'sejal',
        age: 22,
        gender: 'female',
    place(){
        console.log('india');
    },
    city(){
        console.log('jharkand');
    },
    }
    
};

// =================

function thisHuman (name,age,gender) {
    return {
        name,
        age,
        gender,
        place(){
            console.log('india')
        }
    }
}

const asd =thisHuman('parth',20,'male');

// console.log(asd);

//===========================

const employees = [
    {
        id: 1,
        name: 'this',
    },
    {
        id: 2,
        name: 'IS'
    },
    {
        id: 3,
        name: 'asda',
    }
];
const employee = employees.find(function(e){
    return e.name === 'this'
});
// console.log(employee);

const employe = employees.find((e) => e.name === 'IS')
// console.log(employe);


//-------------------------------
let student = [
    {id: 1, _name: 'jay'},
    {id: 2, _name: 'Zonty'},
    {id: 3, _name: 'Abhi'},
    {id: 4, _name: 'Ritikhi'},
];

student.sort((a,b) => {
    const Aaa = a._name.toLowerCase();
    const Bbb = b._name.toLocaleLowerCase();

    if (Aaa < Bbb) return -1;
    if (Aaa > Bbb) return 1;
    return;
})
console.log(student);
