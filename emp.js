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
        console.log(`keep employee1 succefully`)
    }
    catch(err){
        console.log(`error keep employee1 is not succefully`);
    }
}
const saveASycn=(emp)=>{
    fs.writeFile(`employees-data/${emp.name}.txt`,emp.toString(),(err)=>{
           if(err){
        console.log(`error keep employee2 is not succefully`);
    }
    else{
        console.log(`keep employee2 succefully`)
    }
    });
  

}
