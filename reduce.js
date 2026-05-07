function fold(arr,f,acc){
    for(let i=0;i<arr.length;i++){
        acc=f(acc,arr[i])
    }
    return acc 
}

function foldRight(arr,f,acc){
    for(let i=arr.length-1;i>=0;i--){
        acc=f(acc,arr[i])
    }
    return acc
}

function reduce(arr,f,acc=arr[0]){
    if(arr.length<1){
        throw 'Error'
    }
    for(let i=1;i<arr.length;i++){
        acc=f(acc,arr[i])
    }
    return acc
}

function reduceRight(arr,f,acc=arr[arr.length-1]){
    if(arr.length<1){
        throw 'error'
    }
    for(let i=arr.length-2;i>=0;i--){
        acc=f(acc,arr[i])
    }
    return acc 
}
// const adder = (a, b) => a + b
// console.log(foldRight([1,2,3],adder ,2))
// console.log(reduce([1, 2, 3], adder) )