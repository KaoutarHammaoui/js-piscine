function multiply(a,b){
    let res=0;
    for(let i=0;i<b;i++){
        res+=a
    }
    return res
}

function divide(a,b){
    let res=0;
    for(let i=0;i<a;i++){
        let bc=multiply(b,i)
        if(bc===a){
            res=i 
        }else{
            if(bc>=a){
                return i-1
            }
        }
    }
    return res
}

function modulo(a,b){
    let c=divide(a,b);
    let r=(multiply(c,b));
    return r===a?0 :1;
}

console.log(divide(12,3))