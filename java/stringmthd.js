
let a="Hi my friend";
let b="Hello Everybody Everybody";

console.log(a.toUpperCase());
console.log(a.toLowerCase());
console.log(a.indexOf('i'));
console.log(a.lastIndexOf('f'));
console.log(a.includes('i my'));
console.log(a.at(-2));
console.log(a.charAt(1));
console.log(a.concat(b));

 let c="         everbody fine      "
 console.log(c.trim());
 console.log(c.trimStart());
 console.log(c.trimEnd());
 console.log(b.replace("Everybody", "World"));
 console.log(b.replaceAll("Everybody", "Have a nice day"));
 console.log(a.repeat(3));
 console.log(a.slice(4,-3));
 console.log(a.substring(4,2));
 console.log(a.startsWith("hi"));
 console.log(a.endsWith("friend"));
 console.log(a.padStart(13, "H"));

 let d="193";
 console.log(d.padStart(5, `0`));
 console.log(d.padEnd(5, '0'));

 console.log(b.split(" "));
 console.log(a.split(" "));