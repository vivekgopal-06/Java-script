
//var
var area="Gudiyatham";
console.log(area);

// redeclaration
var area=("pernambut");
console.log(area);

//reassignment
area=("vellore");
console.log(area);

// let
let shape="Rectangle"
console.log(shape);

// redeclaration using let keyword redeclaration canot be do
// let shape="square";
// console.log("shape");

// reassignment
shape=("square");
console.log(shape);

// const fixed value
const size=("Medium");
console.log(size);

// redeclaration cannot be do
// const size=("small");
// console.log(size);

// reassignment cannot be do
// size=("XL");
// console.log(size);


// Blocked scope
   
{
  const hospital=("government");
    console.log(hospital);
}
   
// variable names declare outsied the block

let type=("private");
{
  
    console.log(type);
}

// variable var only name declare inside the block

{
  var government=("ESI");
 
}
  console.log(government);

// variable Names and rules

// letters can be use anywher in variables
let Fathername=("gopal");
console.log(Fathername);

// number can be use only on ending at variable 
const color1=("Green");
console.log(color1);

// only 2 symbols can be use $ and _
var $=("Rainbow");
console.log($);

let _=("constant");
console.log(_);

// spaces canot be use in between two words (2 symbols can be used)
let furniture_Type=("sandle");
console.log(furniture_Type);

// camelCase 2nd word of first letter should be caps
var indiaCapital=("Delhi");
console.log(indiaCapital);

// Pascalcase starting letter of 1st and 2nd words should be caps 

let TamilNadu=("chennai");
console.log(TamilNadu);