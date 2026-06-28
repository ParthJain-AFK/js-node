let thisBe = {
    name: 'parth',
    last: 'Jain',
    age: 20
};

console.log(thisBe);
// asking all the things in the object
console.log(thisBe.age);
//  asking only age in side the object

thisBe.name = 'sejal',
thisBe.last = 'ruhee';
// we can change keys in side the object 
console.log(thisBe);

// there is one more way
thisBe['name'] = 'parth';
console.log(thisBe);


let lastName = 'last';
// here we gave an variable to the key last in the object

console.log(thisBe[lastName]);
// we asked to print the lastname which is last which in inside the thisBe object