// // let a=[1,2,3,4,5];
// // // add elements at last
// // (a.push(6,7));
// // console.log(a);
// // // remove one element at last
// // (a.pop());
// // console.log(a);

// // // add elements at first
// // a.unshift(-1,-2);
// // console.log(a);

// // // remove one first element
// // a.shift();
// // console.log(a);

// // // 

// // console.log(a.indexOf(-2));
// // console.log(a.lastIndexOf(5))


// // a=[1,2,3,4,5,6]

// // console.log(a.includes(7));
// // // pass array elements as arrgument check the condition and which element make first true it returns element
// // console.log(a.find((c)=>c>3));
// // // findLast like find() it check from last
// // console.log(a.findLast((c)=>c==5));
// // // pass array element as arrgument check the condition and which element make first true it returns the element index
// // console.log(a.findIndex((c)=>c>3));

// let s=7554;//4
// let d=0; //4

// while(s>0){
//     let c=s%10;//4 5 5 7
//     let e=s-c; // -4 -5- -5 -7
//     e=e/10; // 7550 750 70 0
//     d++;
//     s=e;
// }
// console.log(d);


// find second biggest number

// let a=[100, 90, 80, 70, 110];
// max1=a[0]; //100
// max2=null;
// for(let i=0; i<a.length; i++)
// {
//    if(a[i]>max1){
//     max1=a[i]; //110
  

// }
// }

// for(let i=0; i<a.length;i++){
//     if(max1==a[i]){
//         continue;


//     }
// else if(a[i]>max2){

// max2=a[i];

// }
// }
//  console.log(max1);
//  console.log(max2);


 
// // find vovels  count "Hello World Hava A Good Day"=>9

let str = "Hello World Hava A Good Day";

let count = 0;

for (let i = 0; i < str.length; i++) {
    let ch = str[i].toLowerCase();

    if (
        ch === 'a' ||
        ch === 'e' ||
        ch === 'i' ||
        ch === 'o' ||
        ch === 'u'
    ) {
        count++;
    }
}

console.log("Total number of vowels:"+ count);


// let st = "Hello World Hava A Good Day";

// let cout = 0;

// for (let i = 0; i < str.length; i++) {
//     switch (st[i].toLowerCase()) {
//         case 'a':
//         case 'e':
//         case 'i':
//         case 'o':
//         case 'u':
    
//             cout++;
//             break;
//     }
// }

// console.log("Total number of vowels:", cout);


// vovels  count "Hello World Hava A Good Day"=>9



// find 2nd smallest number
7
let arr=[100, -90, 80, 70, 110]; 

let firstsmall=arr[0];
let secondsmall=null;

for(let i=0; i<arr.length;i++){

if(arr[i]<firstsmall){

    secondsmall=firstsmall;
    firstsmall=arr[i];
}
else if(arr[i]<secondsmall){

  secondsmall=arr[i];

}
}
console.log(firstsmall);
console.log(secondsmall);
console.log("activated");