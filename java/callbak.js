
// function hi(){
//     console.log("hi");
// }
// function call(hi){
//     console.log("vivek");
//     hi();
//    console.log("end");
// }
// call(hi);

//

// function fun1(callback){
//     console.log("fun1");
//      callback();
// }
// function fun2(callback){
//     console.log("fun2");
//     callback();

// }
// function fun3(){
//     console.log("fun3");
     
// }

// fun1(()=>{
//     fun2(()=>{
//         fun3();
//     });
// });

// function fun1(){
//     console.log("fun1start");
//     fun2()
//     console.log("fun1end");
// }
// function fun2(){
//     console.log("fun2start");
//     fun3()
//     console.log("fun2end");
// }
// function fun3(){
//     console.log("fun3start");
  
//     console.log("fun3end");
// }
// fun1();

// function add(a,b){ //a=10; b=5
//    return a+b; //15
// }

// function prt(x,y,z){
//     console.log(x(y,z));//add(10,5) //15
// }
// prt(add,10,5);


// function fun1(a,b){
//     console.log("fun1");
//     a(); //fun2()
//     b(); //fun3()
// }
// function fun2(){
//     console.log("fun2");
//     ;
// }
// function fun3(){
//     console.log("fun3");
//     ;
// }
// fun1(fun2,fun3);

// starttimeout


function add(a,b){
    return a+b;
}

function prt(a,b,c){
    console.log(a(b,c));
}
//  prt(add,10,20);
  
 prt(function(a,b){return(a+b)},10,20);