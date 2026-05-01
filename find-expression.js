function findExpression(n) {
    let r=exp(1,n,"1")
    return r

}
function exp(cn,n,path){
    if(cn>n){
        return undefined
    }
    //   const add4 = '+4'
    // const mul2 = '*2'
    if(cn===n){
        return path
    }

   return exp(cn+Number(add4),n,path+" "+add4) || exp(cn*Number(mul2[1]),n,path+" "+mul2)

}

//  console.log(findExpression(12))