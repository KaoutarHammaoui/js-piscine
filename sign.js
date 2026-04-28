function sign(a){
    if (a>0){
        return 1
    } else if (a<0){
        return -1
    }else{
        return 0;
    }
}

function sameSign(a,n){
    if ((a >0 && n >0) ||(a<0 && n<0) || (a===0 && n===0)) {
        return true;
    }else{
        return false;
    }
}