function nasa(n){
    let res=""
    for(let i=1;i<=n;i++){
        if(i%3==0 && i%5==0){
            res+="NASA";
             if(i!==n){
                res+=' '
            }
        }else if(i%3===0){
            res+="NA"
            if(i!==n){
                res+=' '
            }
        }else if(i%5===0){
            res+="SA"
             if(i!==n){
                res+=' '
            }
        }else{
            res+=i
             if(i!==n){
                res+=' '
            }
        }
    }
    return res
}

 console.log(nasa(20))