function toDate(d){
   return d instanceof Date || typeof d==='number'? d: 'imvalid date' 
    // return new Date(d);
}
function isValid(date){

    // console.log(toDate('2013-01-01'))
    // console.log(toDate('2013-01-01'))
    return !isNaN(toDate(date))
}

function isAfter(date1,date2){
    return date1>date2
}
function isBefore(date1,date2){
    return date1<date2
}

function isFuture(date){
    if(!isValid(date)){
        return false
    }
    const now=Date.now();
    const d=new Date(date)
    return isAfter(d,now)
}

function isPast(date){
    if(!isValid(date)){
        return false
    }
   const now=Date.now();
    const d=new Date(date)
    return isBefore(d,now)
}
// console.log(isPast('2013-01-01'))