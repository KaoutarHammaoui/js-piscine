function slice(a,b,c=a.length){
    let res;

    if(typeof a==='string'){
        res="";
        for(let i=b;i<c;i++){
        res+=a[i]
        }
    }
    if(a instanceof Array){
        res=[]
        let k=0;
        for(let i=b;i<c;i++){
           res[k]=a[i]
           k++
        }
    }
  
    return res
}

console.log(slice([0,1,2,3,4,5,6,7,8,9,10],3))