//Basic Promise

// let mypromise=new Promise((resolve,reject)=>{
//    setTimeout(()=>{
//       resolve("successfully"),
//       reject("Failed");

//    }, 3000);

// })

// mypromise.then(result=>{console.log("Data received successfully")})
// .catch(error=>{console.log("Data not received")});

// Login Validation

//     isLoggedIn=true;
//    let loginPromise=new Promise((resolve,reject)=>{

//    if(isLoggedIn==true){
//       resolve("Login SUccessfully");
//    }
//   else{
//     reject("Invalid login");  
//   }
//   });

//    loginPromise.then(result=>{console.log(result)})
//    .catch(error=>{console.log(error)});

   // Age verification
    
      // let age=17;

      // let agePromise=new Promise((resolve,reject)=>{
      //  if(age>=18){
      //    resolve("Eligble To Vote");
      //  }
      //  else{
      //    reject("Not Eligble To Vote")
      //  }
      // });

      // agePromise.then(result=>{console.log(result)})
      // .catch(error=>{console.log(error)});

      // Bank Transaction

      //  let balance=5000;
      //  let withdrawAmount=3000;

      //  let bankPromise=new Promise((resolve,reject)=>{

      //  if(withdrawAmount<=balance){
      //    resolve("Transaction Successful");

      //  }
      //  else{
      //    reject("Insufficient Balance");

      //  }
      //  });
      // bankPromise.then(result=>{console.log(result)})
      // .catch(error=>{console.log(error)});

      // Basic Promis.all

      // let prom1=new Promise((resolve,reject)=>{
      //     setTimeout(()=>{
      //       resolve("HTML Completed");
      //       console.log("HTML");

      //     }, 2000);
      //   });

      //   let prom2=new Promise((resolve,reject)=>{
      //     setTimeout(()=>{
      //       resolve("Css Completed")
      //       console.log("Css");

      //     }, 3000);
      //   });
         
      //   let prom3=new Promise((resolve,reject)=>{
      //     setTimeout(()=>{
      //       resolve("JavaScript Completed")
      //       console.log("Javascript");
            
      //     }, 1000);
      //   });
        
      //   Promise.all([prom1,prom2,prom3])
      //   .then(result=>{console.log("All courses completed")});
     

      // Promise.all() with Rejection

      // let prom1=new Promise((resolve,reject)=>{
      //     setTimeout(()=>{
      //       resolve("Passed");
      //       console.log("Task 1 Completed");

      //     }, 2000);
      //   });

      //   let prom2=new Promise((resolve,reject)=>{
      //     setTimeout(()=>{
      //       reject("Failed");
      //       console.log("Task 2 Failed");

      //     }, 3000);
      //   });
         
      //   let prom3=new Promise((resolve,reject)=>{
      //     setTimeout(()=>{
      //       resolve("Passed");
      //       console.log("Task 3 Completed");
            
      //     }, 1000);
      //   });
        
      //   Promise.all([prom1,prom2,prom3])
      //   .then(result=>{console.log("All tasks completed")})
      //   .catch(Error=>{console.log("All task failed")});
     

      // Online Shopping Application:

      // let user="Arun";
      // let product="Laptop";
      // let payment="Successfull";

      // let prom1=new Promise((resolve,reject)=>{
      //     setTimeout(()=>{
      //       resolve("user");
      //       console.log("User: Arun");

      //     }, 2000);
      //   });

      //   let prom2=new Promise((resolve,reject)=>{
      //     setTimeout(()=>{
      //       resolve("Laptop")
      //       console.log("Product: Laptop");
      //     }, 3000);

      //   });
         
      //   let prom3=new Promise((resolve,reject)=>{
      //     setTimeout(()=>{
      //       resolve("Payment")
      //       console.log("Payment: Successful");
            
      //     }, 1000);
      //   });
        
      //   Promise.all([prom1,prom2,prom3])
      //   .then(result=>{console.log("Order Details Retrieved Successfully")});

      

      // Student Result System


      let english=85;
      let maths=90;
      let science=75;
      let total=english+maths+science;
      let avg=total/300;
        
       let engprm=new Promise((resolve,reject)=>{
         setTimeout(()=>{
           resolve("Marks");
           console.log("English marks is : 75");
         }, 2000)
      
       });

       let mathprm=new Promise((resolve,reject)=>{
         setTimeout(()=>{
           resolve("Marks");
         console.log("Maths marks is : 90");
         }, 3000)

       });

       
       let scprm=new Promise((resolve,reject)=>{
         setTimeout(()=>{
           resolve("Marks");
         console.log("Science marks is : 75");
         }, 1000)
      });
    
      console.log("Total marks:" + total);
      console.log("Total average:" +avg);
   
       Promise.all([engprm,mathprm,scprm])
       .then(result=>{

          if(avg>=35){
            console.log("Student pass")
          }
          else{
            console.log("Student fail")
          }
         })
       .catch(error=>{console.log("Student Failed")});