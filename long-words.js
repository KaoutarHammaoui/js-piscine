function longWords(arr){
    return arr.every(elem=> elem.length>=5)
}

function oneLongWord(arr){
    return arr.some(ele=> ele.length>=10)
}
function noLongWords(arr){
    return !arr.some(ele=>ele.length>=7)
}
// console.log(noLongWords(['hyoy','helloo']))