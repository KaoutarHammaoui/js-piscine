function split(s,sep){
    let arr=[];
    let sp=''
    let res=""
    for (let i=0;i<s.length;i++){
            if(s[i]===sep[0]){
                for(let k=i;k<i+sep.length;k++){
                    sp+=s[k]
                }
            }
   
        if(sp===sep){
            arr=[...arr,res]
            res=""
            sp=""
            i+=sep.length
        } 
        res+=s[i]
    } 
    if(res!==sep){
        arr=[...arr,res]
    }else{
        arr=[...arr,"undefined"]
    }    

    return arr
}

function join(arr,joiner){
    let res=""
    for(let i=0;i<arr.length;i++){
        if(i!=0 && i!=arr.length){
            res=res+joiner
        }
        res+=arr[i]
    }
    return res
}

// console.log(split('ggg - ddd - b', ' - '))
// console.log(join(['hey', 'girl', 'how', 'is', 'it', 'going'],"----"))
// console.log((split('ee,ff,g,h', ',')))