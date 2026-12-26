// numbers upto 15 digits will accept positive, negative, decimal 
let numerical=2343890490;
console.log(numerical);
console.log(typeof(numerical));

let numerical1=795789.393298;
console.log(numerical1);
console.log(typeof(numerical1));

let numerical2=-328745326585547;
console.log(numerical2);
console.log(typeof(numerical2));

let numerical3=-3287.324987432;
console.log(numerical3);
console.log(typeof(numerical3));

//BigInt use more than 15 digits and include n as at the end of the value;

let numerical4=34274891370784341328749n;
console.log(numerical4);
console.log(typeof(numerical4));

let numerical5=28757832n;
console.log(numerical5);
console.log(typeof(numerical5));

let numerical6=45754975439843278n;
let numerical7=348053278n;
console.log(numerical6*numerical7);
console.log(typeof(numerical6));

// String double quotes
var fruit="dragon";
console.log(fruit);
console.log(typeof(fruit));

//String single quotes
let fruit1='watermelon';
console.log(fruit1);
console.log(typeof(fruit1));

// String Back Ticks
const fruit2=`lichi`;
console.log(fruit2);

//null
let car="Null";
console.log(car);
console.log(typeof(car));

car="swift";
console.log(car);
console.log(typeof(car));

// undefined
let laptop;
console.log(laptop);
console.log(typeof(laptop));

// Symbol
let course1=Symbol("Java");
let course2=Symbol("Java");
console.log(course1==course2);

// non premitive data types
// array
let mark=[98, 87, 74, 78, 98];
console.log(mark);
console.log(typeof(mark));
console.log(mark[3]);

// object

let teams={India:237,
 Pakistan:198,
 Bangladesh:212,
 England:256,
}
 console.log(teams);
 console.log(typeof(teams));

// Function declaration
function bus()
{
    console.log("ac bus");
    console.log("MTC");
    console.log("town bus");

}
//function calling
bus();

