// const student={
// fullName:"sana khan",
// marks:94.4,
// printMarks:function(){
//     console.log("marks=",this.marks);
// },
// };
//lets practice question1 and question2...................
// let DATA="secret information";
// class User{
//     constructor(name,email){
//         this.name=name;
//         this.email=email;
//     }
//     viewData(){
//         console.log("data=",DATA);
//     }
// }
// class Admin extends User{
//     constructor(name,email){
//         super(name,email);
//     }
//     editData(){
//         DATA="some new value";
//     }
// }
// let student1=new User("sana","sana@email.com");
// let student2=new User("shadan","shadan@email.com");
// let teacher1=new User("Dean","dean@college.com");
// let admin1=new Admin("admin","admin@college.com");
//example of Asynchronous.......................
// setTimeout(()=>{
//     console.log("hello");
// },4000);
//2.example...................................
// console.log("one");
// console.log("two");
// setTimeout(()=>{
//     console.log("hello");
// },4000);
// console.log("three");
// console.log("four");
//callbacks.............................................*
//example of synchronus callbacks..................
// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b,sumCallback){
//     sumCallback(a,b);
// }
// calculator(1,2,sum);
//2.example.............................
// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b,sumCallback){
//     sumCallback(a,b);
// }
// calculator(1,2,(a,b)=>{
//     console.log(a+b);
// });
//example of asynchronous callback.........................
// const hello=()=>{
//     console.log("hello");
// }
// setTimeout(hello,3000);
//callback hell...................................*
    //  function getData(dataId,getNextData){
    //     setTimeout(()=>{
    //         console.log("data",dataId);
    //         if(getNextData){
    //             getNextData();
    //         }
    //             },2000);
    //  }
    //  getData(1,()=>{
    //     getData(2,()=>{
    //         getData(3);
    //     });
    //  });
    //Promises........................................*
        //   function getData(dataId,getNextData){
        //     return new Promise((resolve,reject)=>{
        //         setTimeout(()=>{
        //             reject("error");
        //             console.log("data",dataId);
        //             resolve("success");
        //             if(getNextData){
        //                 getNextData();
        //                 }
        //             },5000);
        //         });
        //     }
        //Promise chain.............................................*
        // function getData(dataId){
        //     return new Promise((resolve,reject)=>{
        //         setTimeout(()=>{
        //             console.log("data",dataId);
        //             resolve("success");
        //         },3000);
        //     });
        // }
        // getData(1)
        //     .then ((res)=>{
        //         return getData(2);
        //     })
        //     .then((res)=>{
        //         return getData(3);
        //     })
        //     .then((res)=>{
        //         console.log(res);
        //     });
        //async-await...............................................*
        // function getData(dataId){
        //     return new Promise((resolve,reject)=>{
        //         setTimeout(()=>{
        //             console.log("data",dataId);
        //             resolve("success");
        //         },2000);
        //     });
        // }
        // async function getAllData(){
        //     console.log("getting data1..........");
        //     await getData(1);
        //     console.log("getting data2..........");
        //     await getData(2);
        //     console.log("getting data3..........");
        //     await getData(3);
        // }
