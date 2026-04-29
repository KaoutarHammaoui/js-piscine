function round(a){
    
    let num= Number.parseInt(a);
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
    let num=Number.parseInt(a)
    let mod= a-num
    return mod>0 ? num+1 : num
}

function floor(a){
     let num=Number.parseInt(a)
    let mod= a-num
    if(a>0){
        return num
    }
    return mod!=0 ? num-1 : num
}

function trunc(a){
    let num=Number.parseInt(a)
    return num
}

// const nums = [3.7, -3.7, 3.1, -3.1]
// console.log(nums.map(round))
// console.log(nums.map(floor))
// console.log(nums.map(trunc))
//  console.log(nums.map(ceil))