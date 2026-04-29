function indexOf(a,b,c=0){
    for(let i=c;i<a.length;i++){
        if(a[i]===b){
            return i
        }
    }
    return -1
}

function lastIndexOf(a,b,c=a.length-1){
    for(let i=c;i>=0;i--){
        if(a[i]===b){
            return i
        }    
    }
    return -1
}

function includes(a,b){
    for(let i=0;i<a.length;i++){
        if(a[i]===b){
            return true
        }
    }
    return false
}
console.log(lastIndexOf([1,4,6,8,"hi",9,8,9],8,2))