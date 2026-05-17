class Employee{
    constructor(tz,name,age){
        this.tz=tz
        this.name=name
        this.age=age
    }
    toString(){
        return  `${this.tz} ${this.name} ${this.age}`
    }
}
const fs = require('fs');
const fsPromise = require('node:fs/promises');
fs.mkdir('employees-data',(err)=>{
    if(err){
        console.log(err.message)
    }
    else{
        console.log(`the dir added succesfully`); 
    }
});
const saveSycn=(emp)=>{
    try{
        fs.writeFileSync(`employees-data/${emp.name}.txt`,emp.toString())
        console.log(`keep employee1 succesfully`)
    }
    catch(err){
        console.log(`error keep employee1 is not succesfully`);
    }
}
const saveASycn=(emp)=>{
    fs.writeFile(`employees-data/${emp.name}.txt`,emp.toString(),(err)=>{
           if(err){
        console.log(`error keep employee2 is not succesfully`);
    }
    else{
        console.log(`keep employee2 succesfully`)
    }
    });
const savePromise=(emp)=>{
    return fs.writeFile(`employees-data/${emp.name}.txt`,emp.toString())
}
savePromise(emp)
      .then(()=>{
        console.log(`keep employee3 succesfully`)
      })
      .catch((err)=>{
        console.log(`error!`,err.message);
      });


    const addValue=(emp2)=>{
        const path=`employees-data/${emp2.name}.txt`
        fs.appendFile(path,'5',(err)=>{
            if(err){
                console.log(`error! didn't succesfull to add value to emp2`)
            }else{
                console.log(`add value to emp2 succesfully`)
            }
        })
    }
    module.exports={
        Employee,
        saveSycn,
        saveASycn,
        savePromise,
        addValue
    }
}

