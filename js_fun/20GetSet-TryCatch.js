const notes = {
    nameIS: 'javascript or JS notes', // this is the default valoe of nameIs
    _for: 'notes for revision of JS', // this is the default valoe of _for

    get about(){
        return `${this.nameIS} and ${this._for} ` // here we are creating get function called about and this is using var nameIS and _for. ${nameIS} is index [0] and ${this._for[1] and 'and' is the condition to seprate them into the 2 diffrent index
    },
    set about(value){ // setting the about previsioly we didnt have any proper function in about so it was getting info from here
        
        if (typeof value !== 'string') {
            throw new Error (`value ${value} is not a string`)
        }
        let parts = value.split(' and '); // we are splting the string into 2 parts and usng ' and ' as a condition
        this.nameIS = parts[0]; // we are setting the index 0 of the string to the nameIS and implying that nameIS from the main object using 'this.'
        this._for = parts[1]; // same as this.name but its index [1]
    }
};

// notes.about = 99; // we get it to a number and not a string so line 10
// console.log(notes.about);
try {
    notes.about = 99; // same as line 19 but here we know that it possibke for someone to input not a string
} catch (e) { // if that is true that catch it and then 
    console.log(`error is here ${e.message}`);
    }

// console.log( notes.about );//we are calling the notes(about) because we didnt give any new input its printing default value line 2 and 3

// notes.about = 'notes for JS and good for revision'; // gave new input which meets the condtion of ' and ' so now nameIS changed to 'notes for JS' and _for changed to' good for revision'
// console.log( notes.about )

// notes.about = 'notes for JS and '; // we are leavine _for empty so there is no output it is same as 'notes  js 7' and ''
// console.log( notes.about )

// notes.about = 'idk' // we didnt _for give any thing and left it undefined 
// console.log(notes.about);
