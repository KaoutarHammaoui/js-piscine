function pyramid(s,n){
    let res = ""
    let re = ""
    for (let i = 0; i <n; i++) {
      i!==n-1?re+=' '.repeat(2*i+1)+s.repeat(2*i+1)+'\n' : re+=' '.repeat(2*i+1)+s.repeat(2*i+1);
    }
    return re
}
//  console.log(JSON.stringify(pyramid('*', 5)))