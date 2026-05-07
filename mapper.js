function map(arr,f){
    let res=[]
    for(let i=0;i<arr.length;i++){
        res.push(f(arr[i],i,arr))
    }
    return res
}

function flatMap(arr,f){
    let r=map(arr,f)
    //  console.log(r)
    let c=flat(r,1)

    function flat(r,dp){
        console.log(r)
        let fm=[]
        let flatted=[]
        // console.log('r is',r)
        for(let i=0;i<r.length;i++){

            if(IsArray(r[i],dp)){
                flatted=flat(r[i],1)
                fm.push(...flatted)
                continue
            }else{
                fm.push(r[i])
            }
        }
        return fm
    }

    // console.log(n)


    function IsArray(ele, cn){
       return ele instanceof Array && cn >0
    }

    return c 
}


// const arr=[1,2,3]
// const m=function mul(a){
//     return a*2
// }
// console.log(JSON.stringify(flatMap(arr,m,2)))