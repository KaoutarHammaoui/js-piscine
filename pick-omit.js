function pick(ob,str){
    const cp=Object.assign({},ob)
    str= Array.isArray(str)? str:[str]
    let res={}
    const keys=Object.keys(cp)
    for (let key of keys){
      if(str.includes(key)){
        res[key]=cp[key]
      }
    }
   
    return res
}

function omit(ob,str){
   const cp=Object.assign({},ob)
    let res={}
    const keys=Object.keys(cp)
    for (let key of keys){
      if(!str.includes(key)){
        res[key]=cp[key]
      }
    }
   
    return res
}

// const user = {
//   name: "John",        // property
//   age: 30,             // property
//   sayHi: function() {  // method
//     console.log("Hello!");
//   }
// };
// console.log(omit(user,'name hello age'))