function multiply(a,b){
    let res=0;
    let sign=signf(a,b);
    if(a<0 ){
        a=-a;
    }
    if(b<0){
        b=-b
    }
    for(let i=0;i<b;i++){
        res+=a
    }
    if (sign===1){
        res=-res
    }
    return res
}

function divide(a,b){
    let res=0;
    let sign=signf(a,b);
    if(a<0 ){
        a=-a;
    }
    if(b<0){
        b=-b
    }
    for(let i=0;i<a;i++){
        let bc=multiply(b,i)
        if(bc===a){
            res=i 
        }else{
            if(bc>=a){
                if(sign===1){
                    return -(i-1);
                }
                return i-1
            }
        }
    }
    if (sign===1){
        res= -res
    }
    return res
}

function modulo(a,b){
    let c=divide(a,b);
    let r=(multiply(c,b));
    return a-r;
}

function signf(a,b){
    let sign=0;
    if (!(a>0 && b>0) && !(a<0 && b<0)){
        sign=1
    }
  
    return sign
}
console.log(divide(78,34))