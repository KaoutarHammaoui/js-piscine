function filter(arr,f){
    let res=[]
    for(let i=0;i<arr.length;i++){
        // console.log(arr[i])
        if(f(arr[i],i,arr)){
            res.push(arr[i])
        }
    }
    return res
}
function reject(arr,f){
    let res=[]
    for(let i=0;i<arr.length;i++){
        if(!f(arr[i],i,arr)){
            res.push(arr[i])
        }
    }
    return res
}

function partition(arr,f){
    const passed=filter(arr,f)
    const rejected=reject(arr,f)
    return [passed,rejected]
}
// let arr=[1,2,3,4,5,6,7]
// function bigger(a){
//     return a>3
// }
// console.log(JSON.stringify(partition(arr,bigger)))

let chk2=[  10,
    -10,
    20,
    86,
    2,
    32,
    450,
    950,
    66,
    150,]
function idk(el,i){
   return el % 3 === 0 && i % 2 === 0
}

console.log(filter(chk2,idk))