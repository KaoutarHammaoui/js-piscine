function triangle(s, n) {
    let res = ""
    let re = ""
    for (let i = 0; i < n; i++) {
        if (i !== n - 1) {
            re += s.repeat(i + 1) + "\n"
        } else {
            re += s.repeat(i + 1)
        }
        //  console.log(re)
    }
    return re

}
// console.log(JSON.stringify(triangle('*', 5)))