function forEach(arr,func){
    let exec=0
    for(let i=0;i<arr.length;i++){
       func(arr[i],i,arr)
        // console.log(exec)
    }
    return undefined
}
// const items = ["item1", "item2", "item3"];
// const f=function idk(i){
//     return 'hey'+i
// }
// console.log(forEach(items,f))