function flow(arr){
   return function(...args){
    const i=arr[0](...args)
     return arr.slice(1).reduce((acc,fn)=>fn(acc),i)
   }
}
// const square = (nbr) => nbr * nbr
// const add2Numbers = (nbr1, nbr2) => nbr1 + nbr2

// const flowedFunctions = flow([add2Numbers, square])
// console.log(flowedFunctions(2, 3)) // -> 25