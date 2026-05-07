function every(arr,f){
    for(let i=0;i<arr.length;i++){
        if(! f(arr[i])){
            return false
        }
    }
    return true
}

function some(arr,f){
    for(let j=0;j<arr.length;j++){
        if(f(arr[j])){
            return true
        }
    }
    return false
}

function none(arr,f){
    if(some(arr,f)){
        return false
    }
    return true
}