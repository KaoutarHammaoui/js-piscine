function fusion(a,b){
    let res={}
    const keys= new Set([...Object.keys(a),...Object.keys(b)])
    // let arrays=[]
    // let strs=[]
    for(let k of keys){
        let ak=a[k]
        let bk=b[k]
        if(typeof ak==='undefined'){res[k]=bk; continue}
        if(typeof bk==='undefined'){res[k]=ak;continue}
        // console.log('ak',ak,'bk',bk)
        if(Array.isArray(ak) && Array.isArray(bk)){
            // arrays.push(ak)
            // console.log(arrays)
            res[k]=[...ak,...bk]
        }else if(typeof ak==='string' && typeof bk==='string'){
            res[k]=ak+' '+bk
        }else if(typeof ak==='number' && typeof bk==='number'){
            res[k]=ak+bk
        }else if (typeof ak==='object' && typeof bk==='object'){
            res[k]=fusion(ak,bk)
        }else{
            if (typeof bk !=='undefined' && (typeof ak!== typeof bk)){
                res[k]=bk 
            }
        }
    }
    return res
}

console.log(JSON.stringify(fusion({ a: 1, b: { c: "Salem" } }, { a: 10, x: [], b: { c: "alem" } })))
console.log(fusion({ a: "hello", b: [] }, { a: 4 }))