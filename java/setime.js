
//clearTimeout

// let a=setTimeout(()=>{
//  console.log("hello madam");
// },2000)
//  clearTimeout(a);

 //setInterval


// let arr = [0,1,2,3,4]
// let i=0;
// let a = setInterval(() => {
//     console.log(arr[i]);
//     i++;
//     if(i===5){
//         clearInterval(a);
//     }
// }, 2000);

// setTimeout
function add(a,b,callback){
    setTimeout(()=>{
        callback(a+b); //console.log(a+b);
    }, 3000);
}
function prnt(x,y,z){
    x(y,z,(output)=>{
    console.log(output)});

}
prnt(add,20,30);