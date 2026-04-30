function triangle(s, n) {
    let res = ""
    let re = ""
    for (let i = 0; i < n; i++) {
         re += s.repeat(i+1)+"\n"
        //  console.log(re)
    }
    return re

}
// console.log(JSON.stringify(triangle('*', 5)))