function matchCron(str,date=Date){
    let crons=str.split(' ')
    let hour=new Date(date).getHours()
    let min= new Date(date).getMinutes()
    let mnth=new Date(date).getMonth()+1
    let day=new Date(date).getDay()
    let dayM=new Date(date).getDate()
    // console.log('min',min,'hour:', hour,'mnth:', mnth,'day:',day,'dayMonth',dayM)
    //  console.log(crons[1], hour)
    if((Number(crons[0])!==min && crons[0]!=='*')|| (Number(crons[1])!==hour && crons[1]!=='*')|| (Number(crons[2])!==dayM && crons[2]!=='*') || (Number(crons[3])!==mnth && crons[3]!=='*') || (Number(crons[4])!==day && crons[4]!=='*') ){
        return false
    }
    return true;
}
// console.log(matchCron('* 3 * * *', new Date('2020-05-31 03:00:00')))
