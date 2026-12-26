

for(let i=0; i<5; i++) 
{
    console.log(i); //0 1 2 3 4 
}
 
let i=2
while(i<7){
    console.log(i); // 2 3 4 5 6
    i++;  
}
 a=1
do{
    console.log(a); //1
    a++;
}while(a<5) //2 3 4 

// for of element loop

// for in element index loop

let b=[1,2,3,4,5,6];


for(i of b){
    console.log(i);
}

let obj={
    key1: 1,
    key2: 2,
    key3: 3
}

for(i in obj){
    console.log(i+" " +obj[i]);
}

//let c=1;

// while(c<7) // 1 2 3 4 5 6
//     {
//     if(c==4){
//         c++;  // 5
//         continue; //skip
//     }
//     else{
//         console.log(c); // 1 2 3 5 6
//         c++;            // 2 3 4 6 7
//     }
// }

// while(c<5){ //1 2 3

//     if(c==3){
//         c++; //4
//         break //exit
//     }
//     else{
//         console.log(c); //1 2
//         c++;            //2 3
//     }
// }

//nested loop :


// for(let i = 0 ; i< 2;i++){
//     for(let j = 0 ; j < 2 ; j++){
//         console.log(j);
//     }
// }




