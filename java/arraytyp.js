// array is Hellonon premtive data type stored multiple values and elements is value and used to store multiple types of value like number, string, boolean, null, undefined, bignit in between the element seperate as (,) array defined inside the square brackets
// array elements having index value strar from 0
// each elements having unique index value
// index should be defined as next to the array inside the square brackets a[1] and it returns each element having the index value if there is no element with the index value and returs as undefined
// a=[element0, element1, element2];
// a=[1, String, null, undefined, boolean, bigint]

// methods


let a=[1,2,3,4,5];

// push add elements at last

console.log(a.push(6,7));
console.log(a);
// pop remove one last element
console.log(a.pop());
console.log(a);

//unshit add elements at first
console.log(a.unshift(-1,-2));
console.log(a);

// shift remove one element at first
console.log(a.shift());
console.log(a);

// at return the index value and support negative value
console.log(a.at(-2));

// indexof ot the element
console.log(a.indexOf(3));

// return the element index value from last index 
console.log(a.lastIndexOf(-2));

// includes check the element if present true or false
console.log(a.includes(7));

//find pass array elements as arrguments and check the condition t/f and return elements
let b=a.find((m)=> m>5);
console.log(b);

// findlast it like find and check from last
console.log(a.find((n)=>n==4));

// findIndex()
console.log(a.findIndex(n=>n>2));

// findlastIndex()
console.log(a.findLastIndex(n=>n>5));

// map() create new array with condition and mulitple
a=[1,2,3,4,5];

let c=a.map(o=>o*2);
console.log(c);

// reduce() converet array elements to single element 
  console.log(a.reduce((l,n)=>l+n,0));

//filter elements those true condition

console.log(a.filter(m=>m>2));

// some() like or operator

console.log(a.some(p=>p>4));

// every like and operator
console.log(a.every(q=>q>2));

// reverse index order of element
  console.log(a.reverse());

// concat() join two array
console.log(a.concat(a));

// join() covert array to string
a= ["hi" , "vivek"];
console.log(a.join(" from "));

// to string() just convert array to string
console.log(a.toString());

// slice() make a copy of start and end elements
let d=[1,2,3,4,5,6,7];

console.log(d.slice(-5,3));
// splice() cut a element from array and next to index numberx
console.log(d.splice(-6,4));

let ae = [1,2,3,4,5];
console.log(ae);
console.log(ae.slice(-3,3));
console.log(ae.splice(-4,1));
console.log(ae);