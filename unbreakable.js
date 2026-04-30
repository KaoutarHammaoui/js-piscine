function split(s,sep){
   
    let arr=[];
    let sp=''
    let res=""
     if(sep===""){
        for(let c=0;c<s.length;c++){
            arr.push(s[c])
        }
        return arr
    }

    for (let i=0;i<s.length;i++){
        sp=""
            if(s[i]===sep[0]){
                for(let k=i;k<i+sep.length && k<s.length ;k++){
                    sp+=s[k]
                }
            }
        if(sp===sep){
            arr.push(res)
            res=""
            sp=""
            i+=sep.length-1
            continue
            
        } 
        if(s[i]!==undefined){
            res+=s[i]
        }
    } 
        arr.push(res)
    return arr
}

function join(arr,joiner){
    let res=""
    for(let i=0;i<arr.length;i++){
        if(i!=0 ){
            res=res+joiner
        }
        res+=arr[i]
    }
    return res
}

//  console.log(split('ggg - ddd - b', ' - '))
// console.log(join(['hey', 'girl', 'how', 'is', 'it', 'going'],"---"))
//  console.log((split('ee,ff,g,' ,  ',')))
//  console.log(split('rrrr', 'rr')) 
//  console.log(('rrrr').split('rr'))
// console.log(split("abc", ""))
// console.log(split('Riad', ''))
// console.log(('Riad').split(''))