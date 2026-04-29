function slice(a,b,c=a.length){
    let res;

    if(typeof a==='string'){
        res="";
        if(b<0){
          b=a.length +b 
        }
        if (c<0){
            c=c+a.length
        }
        for(let i=b;i<c;i++){
        res+=a[i]
        }
    }



    if(a instanceof Array){
        res=[]
        let k=0;
        if(b<0){
            b=b+a.length
        }
        if(c<0){
            c=c+a.length
        }
        for(let i=b;i<c;i++){
           res[k]=a[i]
           k++
        }
    }
  
    return res
}

console.log(slice('abcdef', -2));