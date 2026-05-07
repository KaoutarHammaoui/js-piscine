function adder(arr,i=0){
    return arr.reduce((ac,val)=>ac+val,i)
}

function sumOrMul(arr,i=0){
    let res=0
    function OddEven(n){
        if(n%2===0){
            return true
        }else{
            return false
        }
    }
   
  return  arr.reduce((res,vl) =>OddEven(vl)? res*=vl :res+=vl,i)
}

function funcExec(arr,val){
    return arr.reduce((acc,fn)=> fn(acc),val)
}

console.log(adder([9, 24, 7, 11, 3], 10))
// console.log(sumOrMul([2,4,5,6]))
// console.log(funcExec([sumOrMul([1,2,3])]), adder([1,2]))