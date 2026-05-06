function countLeapYears(date){
    let count=0
    let actualYear=new Date(date).getFullYear()
    // console.log(actualYear)
    for(let i=1;i<actualYear;i++){
        if((i%4===0 && i%100!==0)|| (i%400===0)){
                count++
        }
    }
    return count
}
// console.log(countLeapYears(new Date('1664-08-09')))
// console.log(countLeapYears(new Date('2020-01-01'))) 