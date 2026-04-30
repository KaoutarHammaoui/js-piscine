function split(s,sep){
    let arr=[];
    let sp=''
    let res=""

    for (let i=0;i<s.length;i++){
        if(s[i]===sep){
            arr=[...arr,res]
            res=""
            continue
        } 
        res+=s[i]
    }
     
    arr=[...arr,res]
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

// console.log(split("hey girl how is it going"," "))
// console.log(join(['hey', 'girl', 'how', 'is', 'it', 'going'],"-"))