const fs = require('fs');
if(!fs.existsSync('employees-data')){
     fs.mkdirSync('employees-data');
      console.log(`the dir added succesfully`);
} 
const{Employee,saveSycn,saveASycn,savePromise,addValue,showNames}=require('./emp.js')
const e1=new Employee("313635214","avi",28);
const e2=new Employee("123456789","beni",32);
const e3=new Employee("987654321","shimi",40);
saveSycn(e1);
saveASycn(e2);
savePromise(e3)
      .then(()=>{
        console.log(`keep employee3 succesfully`)
      })
      .catch((err)=>{
        console.log(`error!`,err.message);
      });
addValue(e2);
showNames();



