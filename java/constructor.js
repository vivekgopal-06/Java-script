
// class arrange{

//     name="vivek";
//     id=12456;

// }
// let obj1=new arrange();
// console.log(obj1);

//constructor

// class arrange{
    
//     constructor(a,b)
//     {
//         this.name=a;
//         this.id=b;
//     }
// }
//     let obj1=new arrange("vivek",12234);
//     console.log(obj1);

// class arrange{

//    name;
//    age;
//    constructor(a,b){
//     this.name=a;
//     this.age=b;
//    }
// }
// let obj1=new arrange("nivik", 1);
// console.log(obj1);

// class arrange{

//     name="vivek";
//     age=35;

//     dis(){
//         let a=10;
//         let b=20;
//         console.log(a+b);
//         console.log(this.age);
//     }
// }

// let obj1=new arrange();
// console.log(obj1);
// obj1.dis();

// class arrange{

//     name="vivek";
//     age=35;

//     dis=function(){
//      let a=10;
//      let b=20;
//      console.log(a+b);
//      console.log(this.name);

//     }
// }
// let obj1=new arrange();
// console.log(obj1);
// obj1.dis();

//getter

// class arrange{

//     constructor(a){
//         this.name=a;
//     }

//     get value(){

//         return this.name;

//     }
// }

// let obj1=new arrange("vivek");
// console.log(obj1);

// console.log(obj1.value);

//setter


// class arrange{

//     constructor(a,b){
//         this.name=a;
//         this.age=35;
//     }

//     set value(a){
       
//         this.name="nirvik";

//     }
// }

// let obj1=new arrange("vivek", 35);
// console.log(obj1);
// obj1.value="setter";
// console.log(obj1);


class arrange{

    name="vivek";
    age=35;

    dis=function(a,b){
     this.name=a;
     this.age=b;
     console.log(a,b);
    }
}
let obj1=new arrange();
console.log(obj1);
obj1.dis("vivek",35);
