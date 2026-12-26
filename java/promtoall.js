// Promise

// let prm1=new Promise((resolve,reject)=>
// {resolve("successfull"),reject("failure")});
// prm1.then((reuslt)=>{console.log("success")}).catch((error)=>{console.log(error)})
// 

// let a=30;

// let prm2=new Promise((resolve,reject)=>{

//     if(a==30){
//         resolve("success")
//     }
//       else{
//         reject("fail")
//       }
//     });
//     prm2.then((result)=>{console.log("pass")}).catch((error)=>{console.log("fail")});


    // Promise all
       let nam="vivek";
       let id=1234;

    let prm1=new Promise((resolve,reject)=>{
     if(nam==="vivek"){
        resolve("sucess");
     }
    
     else{
        reject("failure");
    }
    });
    let prm2=new Promise((resolve,reject)=>{
     if(id===134){
        resolve("sucess");
     }
    
     else{
        reject("failure");
    }
   });

    Promise.all([prm1,prm2])
    .then((result)=>{console.log(result)})
    .catch((error)=>{console.log(error)});

// // setTimeout
// let prm1=new Promise((resolve,reject)=>{
//  setTimeout(()=>{
//     resolve("successfull_1"),
//     reject("failure_1")
//     },5000)
//  });

// let prm2=new Promise((resolve,reject)=>{
// setTimeout(()=>{
//     resolve("successfull_2"),
//     reject("failure_2")
//     },3000)
//  });

//  Promise.all([prm1,prm2])
//  .then(result=>{console.log(result)})
//  .catch(error=>{console.log(error)});