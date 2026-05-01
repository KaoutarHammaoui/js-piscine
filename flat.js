function flat(array,depth=1){
    let arr=[];
    let count=depth;
    let flatted=[]
    for(let i=0;i<array.length;i++){
        let elem=array[i];
        let isit=IsArray(elem,count);
        if(isit){
           flatted=flat(elem,count-1)
            arr.push(...flatted)
            continue
        }   
        else{
            arr.push(elem);
        }
    }
    return arr
}
// const arr1 = [0, 1, 2, [3, 4]];
//  console.log(arr1.flat());

//  const arr2 = [0, 1, [2, [3, [4, 5]]]];
//  console.log(JSON.stringify(arr2.flat(Infinity)));
// console.log(JSON.stringify(flat([1, [2]])))
// console.log(JSON.stringify([1, [2]].flat([1, 2]) ))
//  console.log(arr2.flat(Infinity))

function unpack(elem){
    let res=[]
    for(let k=0;k<elem.length;k++){
        res.push(elem[k])
    }
    return res
}

function IsArray(elem, count){
    return elem instanceof Array && count>0? true :false
}