function addWeek(date){
    const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday','secondMonday','secondTuesday','secondWednesday','secondThursday','secondFriday','secondSaturday','secondSunday']

    let mypoch=new Date('0001-01-01')
    let totNumberFromEpoch=(Math.floor(date.getTime()- mypoch.getTime()))/(24*60*60*1000);
   let idx=Math.trunc(totNumberFromEpoch)%14
   idx=(idx+14)%14
    return days[idx]
}

function timeTravel({ date, hour, minute, second }){
    let cpDate=new Date(date)
        // console.log(cpDate)
     cpDate.setHours(hour)   
     cpDate.setMinutes(minute)
     cpDate.setSeconds(second)
    //  console.log('offset:',cpDate.getUTCMilliseconds())
    //  console.log(cpDate,date)
     return cpDate;
}

//  console.log(addWeek(new Date("0001-01-02")))
console.log(timeTravel({
  date: new Date("2020-05-29 23:25:22"),
  hour: 21,
  minute: 22,
  second: 22,
}).toString())