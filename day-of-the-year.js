function dayOfTheYear(date){
    let year=new Date(date).getUTCFullYear();
    let res=0;
    let daysNumber={1:31,2:28,3:31,4:30,5:31,6:30,7:31,8:31,9:30,10:31,11:30,12:31}
    if ((year%4===0 && year%100!==0)|| (year%400===0)){
        daysNumber[2]=29
    }

    let day=new Date(date).getUTCDate()
    let mnth=new Date(date).getUTCMonth()+1
    for(let i=1;i<mnth;i++){
        res+=daysNumber[i]
    }
    // console.log('mnth:',mnth,'day:',day)
    // console.log(daysNumber[2])
    return res+day
}
// console.log(dayOfTheYear(new Date('2048-12-08')))//343
// console.log(dayOfTheYear(new Date('1664-08-09')))//222
// console.log(dayOfTheYear(new Date('0001-01-01')))//1
// console.log(dayOfTheYear(new Date('1600-12-31')))//366
// console.log(dayOfTheYear(new Date('2020-06-22')))//174
// console.log(dayOfTheYear(new Date('2048-11-08')))//313