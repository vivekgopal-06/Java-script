
let a=6;
let b=7;

// arithmatic operators
// + - * / ** %

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a**b)  //a power of b
console.log(a%b); //module

// Comparsion operators
// == != === !== > <  >= <=
console.log(a==b); //t //f
console.log(a!=b); //t
console.log(a===b); 
console.log(a!==b);
console.log(a>b);
console.log(a<b);
console.log(a>=b);
console.log(a<=b);

// assignment operators
// = += -= *= /= %= **=

 a +=6; // a=a+6; 6+6=>12; a=12;
console.log(a);

 a-=6; //a=a-6; 6-6=>0; a=0;
 console.log(a);

 a**=2;//a=6**2; 6**2=>66; a=66
 console.log(a);

//  logical operator
// && || !

let c=3;
let d="3";
// And
console.log(c==d && c!=d); //t / f
console.log(c!=d && c===d); //f /f

//OR
console.log(c===d || c!=d); //f /f

// Not
console.log(!(c==d || c!=d));//t/f
console.log(!(c===d)); //t

// Task
console.log( !( c > d && c < d || c == d && c === d || c < d )); //true

//                !(F  &&    F   ||   T    &&   F     ||   F)

//                       !(F     ||         F         ||   F)

//                          console.log(!( F || F))//t


// bitwise & | ~

let e=5;
let f=6;

console.log(e&f); // 4
console.log(e|f); // 7
console.log(~e); // 

// ++ --

let g=9;

console.log(g);//9
console.log(g++);//9
console.log(g);//10

console.log(g);//10
console.log(++g);//11
console.log(g);//11

console.log(g);//11
console.log(g--);//11
console.log(g);10

console.log(g);//10
console.log(--g);//9
console.log(g);//9

// (h) ?t :f

let h=100;


console.log((h==100) ? h=20 : h=10); //t

// doubt

((h===100) ? h=5 : h=45); //f
console.log(h);


//?? doubt

  let x = "g";

  let y = 99;

  let z = x ?? y;

  console.log(z);

// typeof

 console.log(typeof("x"));
