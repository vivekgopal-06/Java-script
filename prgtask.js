// Find whether a number is even or odd.


// let arr=[1,2,3,4,5,6,7,8];

// for(i=0; i<arr.length; i++){
    
//     if(arr[i]%2==0){
//         console.log("Print even number:"+ arr[i]);
//     }

//     else {
//         console.log("print odd number:" +arr[i]);
//     }
// }

// let num=8;

// if(num%2==0){
//     console.log("print even number");
// }
// else{
//     console.log("print odd number");
// }

// Find the largest of three numbers.

// let arr=[78,89,45,56,76];
// frst_max=arr[0];
// scnd_max=null;
// thrd_max=null;

// for(let i=0; i<arr.length; i++){
//     if(arr[i]>frst_max){
//         frst_max=arr[i];//89
//         scnd_max=thrd_max;
//         thrd_max=frst_max;
//     }
//     else if(arr[i]>scnd_max)
//         {
//            scnd_max=arr[i]; //78
//     }
//     else(arr[i]>thrd_max)
//     {
//         thrd_max=arr[i] //76
//     }
// }
// console.log(frst_max);
// console.log(scnd_max);
// console.log(thrd_max);

//  Reverse a number

// let num=1234345;
// let num1=num;
// let rev=0;
// while(num>0){
//    rev=(rev*10)+num%10;
//    num=Math.floor(num/10);
  
// }
// Palindrome
// console.log(rev);
// if(num1==rev){
//     console.log("print palindrome");
// }
// else{
//     console.log("not palindrome");
// }



// Find the factorial of a number.

// let num=6;
// let fact=1;

// for(i=1;i<=num; i++){
   
//     fact=fact*i;

// }
// console.log(fact);

 
// Check whether a number is prime.

// let num=[1,4,17,19,34];



// for(let i=0; i<num.length; i++){
//      let count=0;
//     for(let j=1; j<=num[i];j++){
    
//      if(num[i]%j===0){
//       count++

//     }
//     }
//     if(count===2){
//         console.log("prime number:" + num[i])
//     }
// else{
//     console.log("not prime number:" + num[i]);
// }
// }


//Find whether a year is a leap year

// let year=2024;


// if(year%4===0)
// {
//     console.log("leap year");
// }
// else{
//     console.log("not a leap year");
// }

// let years=[1894,2098,1867,2037];


// for(i=0; i<years.length; i++)
// {
//     let year=years[i]

//     if(year%4===0){
//         console.log("leap year:"+ year);
     
//     }
//     else {
//         console.log("not a leap year:" + year);
//     }
// }


// // Print the Fibonacci series.
//  let n=10;
// let a=0;
// let b=1;

// for(let i=0; i<n; i++){
//   console.log(a);
// let c=a+b;
// a=b;
// b=c;

// }

// doubt
//  Find the sum of digits of a number.

// let num = 12345;
// let sum = 0;

// while (num > 0) {
//     let digit = num % 10;
//     sum += digit;
//     num = Math.floor(num / 10);
// }

// console.log("Sum of digits:", sum);


// Find the longest word in a sentence

// let a="the world are looks beautiful";
// let b=a.split(" ");
// let max=b[0];
// for(let i=0; i<b.length; i++){
    

// if(b[i].length > max.length){
//    max=b[i];
    
// }
// }
// console.log("Largest word:" +max);
// console.log("Length of word:" +max.length);


//  Reverse a string without using reverse().

// let nam="vivek";
// let nam1=nam;
// let rev="";

// for(i=nam.length-1; i>=0; i--){

//     rev=rev+nam[i];
// }

// if(nam1===nam){
//     console.log("palindrome");
// }
// else{
//     console.log("not palindrome");
// }
// console.log(rev)

// Count the number of vowels in a string.

// let a="vivek Nirvik Pavithra";
// let count=0;
// let b=a.toLowerCase();
//   for(let i=0; i<b.length; i++){

//     if(b[i]=="a" || b[i]=="e" || b[i]=="i" || b[i]=="o" || b[i]=="u")
//         {

//     count++
//   }
// }

//   console.log(count);

// Find the number of characters in a string without using length.
//  let st="vignesh shivan dube karthi suburaj";
//  let count=0;

//  for(let i=0; i<st.length; i++){
//      count++
//  }
//  console.log(count);


//Find the frequency of each character.

// let a="Pavithra"
// let fre={ };
// let i=0;

// while(a[i]!==undefined)
//   {
//   let ch=a[i];

// if(fre[ch]==undefined){
//   fre[ch]=1
// }
// else{
//   fre[ch]++;

// }
// i++;
//   }
//   console.log(fre);

// Find duplicate characters in a string.

// let st="vivsdajdslkjvjlsb";
// let dup={ };

// for(let i=0; i<st.length; i++){
   
// let ch=st[i];
// if(dup[ch]===undefined){
//   dup[ch]=1;


// } else{
// dup[ch]++
  
// }
// }
// console.log(dup);

//  Remove duplicate characters from a string.

// let a="vivek pavithra nirvik";
// let dup={ };
// let out=" ";
// for(let i=0; i<a.length; i++){

//   let ch=a[i];

// if(dup[ch]===undefined){
//    dup[ch]=1;
//    out=out+ch;

// }

// }
 
// console.log(out);

// Reverse each word in a sentence.

// let a="Reverse each word in a sentence";
// let rev=" ";
// let word=a.split(" ");

// for(i=0; i<word.length; i++){
//  let b=word[i].split(" ");
//      rev=rev+b.reverse().join(" ")+" ";

// }
// console.log(rev.trim());

// Find the longest word in a sentence.

// let st="The Governmetn Job Notification Reliased";

// let long=st.split(" ");

// let word=" ";

// for(i=0; i<long.length; i++){

// if(long[i].length>word.length){
  
//       word=long[i];
// }
// }
// console.log(word);
// console.log(word.length);

// Check whether two strings are anagrams.

// let a="silent";
// let b="Listen";

// let st1=a.toLowerCase().split("").sort().join("")
// let st2=b.toLowerCase().split("").sort().join("")
// if(st1===st2){
//     console.log("strings are anagrams");
// }
// else{
//     console.log("strings are not anagrams")
// }

// Find duplicate elements in an array.

// let num=[2,5,4,3,2,6,4];

// for(let i=0; i<num.length; i++){
//     for(let j=i+1; j<num.length; j++){
//     if(num[i]==num[j]){
       
//          console.log("duplicate:" +num[i])
//          break;
//     }
    
// }
// }

// Remove duplicate elements from an array.

// let a=[1,3,4,5,7,8,4,3];
// let rem=" ";
// for(let i=0; i<a.length; i++){
//     for(let j=i+1; j<a.length; j++){
//         if(a[i]==a[j]){
//             rem=a[i];
//             console.log("duplicate remov:"+rem);
            
//         }
//     }
// }
//  Find the missing number in an array

// let num=[1,2,4,5]  //28

// let n=5 //45
// let total=(n*(n+1)/2) //15
// let sum=0;

// for (let i=0; i<num.length; i++){
//  sum+=num[i];

// }
//  let missing=total-sum;

//  console.log("missing number:",missing);


//  Find the missing number in an array

// let arr=[1,3,4,6,8,9]; //2,5,7 31

// // actuall 45

// let miss=[];

// for(i=0; i<arr.length-1; i++){

//     if(arr[i+1]-arr[i]>1){
//     miss.push(arr[i]+1);
  
//     }

// }

// console.log("missing number:"+miss);

// Move all zeros to the end.

// let arr=[3,4,5,0,2,0,4,0]
// let result=[];

// for(let i=0; i<arr.length; i++){

// if(arr[i]!==0){
//     result.push(arr[i]);
// }

// }


// for(let i=0; i<arr.length; i++){

// if(arr[i]==0){
//     result.push(0);
// }

// }
// console.log(result);

// // Find the sum of all array elements.

// let arr=[1,3,4,5,7,8,9]

// let sum=0;

// for(let i=0; i<arr.length; i++){
//     sum=sum+arr[i]
     

// }
// console.log(sum);


// Merge two arrays without duplicates

// let arr=[1,2,3,6,1];
// let arr1=[2,3,4,6];
// let res=[];

// for (let i=0; i<arr.length; i++){
//     if(!res.includes(arr[i])){
//         res.push(arr[i]);
//     }
// }

//   for(let j=0; j<arr1.length; j++){
//       if(!res.includes(arr1[j])){
//         res.push(arr[j]);
            
//         }
//     }
//        console.log(arr.concat(arr1));
//        console.log(res);
 
// Find common elements between two arrays.

// let arr=[1,3,4,5,7,8,3,5]
// let arr1=[3,4,5,7,1,2,8]
// let common=[];
// for (let i=0; i<arr.length;i++){
//     for(let j=0; j<arr1.length; j++){
//        if(arr[i]===arr1[j]&&!common.includes(arr[j])){
//           common.push(arr[j]);
//     }

// }
// }
// console.log(common);

// string 
//  Find the first non-repeating character in a string

// let str="Hi Hello Everybody comes";

// console.log(str.toLowerCase());

// for(let i=0; i<str.length; i++){
//     let count=0;
// for(let j=0; j<str.length; j++){
//     if(str[i]===str[j]){
//         count++;
//     }
// }
// if(count===1){
// console.log(str[i]);
// }
// }

// Find the first repeating element in an array.

// let str="good";
// let dup=[];

// for(let i=0; i<str.length; i++){
//     for(let j=i+1; j<str.length; j++){

    
//     if(str[i]===str[j])
//         {
//          dup.push(str[i]);
//          break;
//     }
// }
//     if(dup.length>0){
//         break;
// }
// }
// console.log(dup);

// Find the maximum occurring character in a string.

// let str="Everyboys happening the street arounding the management";
// let max=0;
// let maxchar=" ";

// for(i=0; i<str.length; i++){
//      let count=0;
//     for(let j=0; j<str.length; j++){
//         if(str[i]===str[j]){
//              count++;
        
//         }
//     }
//     if(count>max){
//         max=count;
//         maxchar=str[i];
//     }
        
// }
// console.log(maxchar);
// console.log(max);

// Find pairs whose sum equals a given number.

// let arr=[1,2,3,4,5,6,7,8];
// let target=9

// function pairs(arr,target){
// for(let i=0; i<arr.length; i++){
//     for(let j=i+1; j<arr.length;j++){
//         if(arr[i]+arr[j]===target){
//             console.log(arr[i],arr[j]);

//         }
//     }
// }
// }

// pairs(arr,target);

// atm pin number wrong 3 times more than 

// let pinno=6791;
// let wrong=0;
// while(wrong <3 ){
//     console.log("enter pin number");

//     if(pin==pinno){
//         console.log("correct pin");
        
//     }
//     else{
//         wrong++
//         console.log("block the account");
//     }
//     if(wrong==3){
//         console.log("block the card");
//     }
// }

// // Rotate an array to the left by two positions.

// let arr=[1,2,3,4,5,6];
// let rotate=arr.slice(-4).concat(arr.slice(0,2))
// console.log(rotate);

// Rotate an array to the right by two positions.

// let arr=[1,2,3,4,5,6,7,8]
// let rotate=arr.slice(2).concat(arr.slice(0,2));
// console.log(rotate);

// Find the intersection of two arrays.

// let arr=[1,2,3,4,5]
// let arr2=[2,3,5];
// let count=0;
// let dup=[]
// for (let i=0 ;i<arr.length; i++){
//     for(let j=0; j<arr2.length; j++){
//         if(arr[i]===arr2[j]){
//             dup.push(arr[i]);
//             count++
//         }
// }
// }
// console.log(dup);
// console.log(count);

// Arrya type

let arr=[1,2,3,4,5,6];
// arr.push(7);
// console.log(arr);

// console.log(arr.pop());
// console.log(arr);

// arr.unshift(0);
// console.log(arr);

// console.log(arr.shift());
// console.log(arr);

// console.log(arr.at(0))

// console.log(arr.indexOf(6))

// console.log(arr.lastIndexOf(3))

// console.log(arr.includes(5));

// let find=arr.find((m)=>m>4);
// console.log(find);

// let findlast=arr.findLast((m)=>m<6)
// console.log(findlast);

// let findindx=arr.findIndex(m=>m>5)
// console.log(findindx);

// let findlast=arr.findLastIndex(m=>m<5)
// console.log(findlast);

// let mult=arr.map(m=>m*4)
// console.log(mult);

// console.log(arr.reduce((l,n)=>l+n));

// console.log(arr.filter(m=>m<3));

// let mark=[10,20,37,50,70]

// console.log(mark.some(m=>m<35));

//  console.log(arr.every(m=>m<10))


// console.log(arr.reverse());

// let arr1=[7,8,9,10];
// console.log(arr.concat(arr1));

// let arr2=["Hi", "vivek"];
// console.log(arr2.join(" "));

// console.log(arr.toString());

// console.log(arr2.toString());

// console.log(arr2.slice(2));


// console.log(arr2.splice(2));

// string method;

let str="Hello vivek  gopal";


// console.log(str.toUpperCase());

// console.log(str.toLowerCase());

// console.log(str.indexOf('v'));

// console.log(str.lastIndexOf('g'));

// console.log(str.includes('g'));

// console.log(str.at(-5));

// console.log(str.charAt(2));

// console.log(str.concat(str1));

// console.log(str.trim());

//  console.log(str.trimStart());

// console.log(str.trimEnd());

// console.log(str1.replace("Nirvik" , "pavithra"));

// console.log(str.replaceAll("Hello vivek  gopal", "Good morning"));

// console.log(str.repeat(2));

let str1="Nirvik";
// console.log(str.slice(0,4));

// console.log(str1.split())

// console.log(str1.substring(5,2));

console.log(str1.startsWith("Nir"));

console.log(str1.endsWith("vik"));

let a="55";

console.log(a.padStart(5,"5"));

console.log(a.padEnd(4,"66"));
