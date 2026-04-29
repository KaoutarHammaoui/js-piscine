function arrToSet(a){
    var myset=new Set(a)
    return myset
}

function arrToStr(a){
    var mystr= a.join('');
    return mystr
  
}
function setToArr(a){
     const myArray=[...a]
     return myArray
  
}
function setToStr(a){
    const myst=[...a].join('');
    return myst;
  
}
function strToArr(a){
    const myarray=a.split('');
    return myarray;
  
}
function strToSet(a){
    const myset= new Set(a);
    return myset;
}
function mapToObj(a){
    const myobj= Object.fromEntries(a)
    return myobj;
}
function objToArr(a){
    const arr=Object.values(a)
    return arr;
}
function objToMap(a){
  const map=new Map(Object.entries(a));
  return map;
}
function arrToObj(a){
    const myobj={...a};
    return myobj; 
}
function strToObj(a){
    const str=a.split('');
    const arr={...a};
    return arr;
}

function superTypeOf(a){
   return a instanceof Map? "Map": a instanceof Set? "Set" :typeof a==="object"?"Object":typeof a==='string'?"String":typeof a==='number'? "Number": typeof a==="function"? "Function": a instanceof Array? "Array" :a ===null? "null" :typeof a 
}

// const str = 'hello'
// const arr = [1, 2, 1, 3]
// const obj = { x: 45, y: 75, radius: 24 }
// const set = new Set()
// const map = new Map()
// set.add(1)
// set.add(2)
// set.add(1)
// set.add(3)
// map.set('a', 1)
// map.set('b', 2)
// map.set(3, 'c')
// map.set(4, 'd')

// const func=superTypeOf(superTypeOf);
// console.log(func)