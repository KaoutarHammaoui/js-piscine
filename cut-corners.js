function round(a){
    
    let num= trunc(a);
    let mod= a-num;
    if (mod>0.4 ){
        return num+1
    }else if(mod< -0.5 && mod<0){
        return num-1
    }else{
        return num;
    }
}

function ceil(a){
    let num=trunc(a)
    let mod= a-num
    return mod>0 ? num+1 : num
}

function floor(a){
     let num=trunc(a)
    let mod= a-num
    if(a>0){
        return num
    }
    return mod!=0 ? num-1 : num
}

function trunc(a){
    let nu=0;
    if(a>0){
        if(a<100){
            for(let i=0;i<a;i++){
              nu=i
            }
        }else if(a>=100 && a<=1000){
            for(let i=0;i<a;i+=100){
                nu=i
            }
        }else if(a>1000 && a<=10000){
             for(let i=0;i<a;i+=1000){
                nu=i
            }
        }else{
             for(let i=0;i<a;i+=10000){
              nu=i
            }
        }
        
        return nu

    }else{
        if(a<100){
            for(let i=0;i>a;i--){
                nu=i
            }
        
        }else if(a>=100 && a<=1000){
            for(let i=0;i>a;i-=100){
                 nu=i
            }
        }else if(a>1000 && a<=10000){

            for(let i=0;i>a;i-=1000){
                nu=i
            }
        }else{
            for(let i=0;i>a;i-=10000){
                nu=i
            }
        }
        
//
        // for(let i=0;i>a;i--){
        //     nu=i
        // }
        return nu
    }
    
}


//  const nums = [3.7, -3.7, 3.1, -3.1]
//  console.log(nums.map(round))
//   console.log(nums.map(floor))
//  console.log(nums.map(trunc))
//   console.log(nums.map(ceil))