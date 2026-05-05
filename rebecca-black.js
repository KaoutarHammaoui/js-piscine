function isFriday(date){
    const dt=new Date(date)
    const day=dt.toString().split(' ')
    return day[0]==='Fri'
}

function isWeekend(date){
    const dt=new Date(date)
    const day=dt.toString().split(' ')
    return day[0]==='Sat' || day[0]==='Sun'
}

function isLeapYear(date){
    const dt=new Date(date).getFullYear()
    return Number(dt)%4===0
}

function isLastDayOfMonth(date){
    const dt=new Date(date)
    const mnth=dt.getMonth()
    // console.log(mnth)
    const day=dt.getDate()
    const year=dt.getFullYear()
    
    const dateAfer=new Date(year,mnth,day+1)
    const mnthAfter=dateAfer.getMonth()

    return mnth!==mnthAfter
    
}

console.log(isLastDayOfMonth('2020-02-29'))