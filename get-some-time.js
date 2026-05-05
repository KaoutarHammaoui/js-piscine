function firstDayWeek(num,str){
    if(num<1 || num>53){
        return 'invalid number'
    }
    const week=(num -1)*7
    const dt=new Date(0)
    dt.setFullYear(Number(str),0,1)
    const date=dt.getDay()
    const daysB=date===0?6:date-1
    dt.setDate(dt.getDate()-daysB);
    dt.setDate(dt.getDate()+week)
    if(dt.getFullYear()<Number(str)){
      return  '01-01-'+str
    }
    return dt.toISOString().split('T')[0].split('-').reverse().join('-')
   
}
 console.log(firstDayWeek(52,'2012'))
// toISOString().split('T')[0];