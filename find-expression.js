function findExpression(n) {
    let r=exp(1,n,"")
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

   return exp(cn+4,n,path+add4) || exp(cn*2,n,path+mul2)

}

console.log(findExpression(8))