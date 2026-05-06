
function citiesOnly(arr){
   const testing = arr.map((elem)=> elem.city  )
   return testing
}

function upperCasingStates(arr){
    const splited=arr.map((elem)=> elem.split(' ').map((fst)=>fst[0].toUpperCase()+fst.slice(1)).join(' '))
    return splited
}

function fahrenheitToCelsius(arr){
    const cel=arr.map((e)=>(Math.floor((Number(e.split('°')[0])-32)/1.8))+'°C')
    return cel
}
function trimTemp(arr){
    const rep= arr.map(temp=>({...temp,temperature:temp.temperature.replaceAll(' ','')}))
    return rep
}

function tempForecasts(arr){
    const r=arr.map(elem=>(`${(Math.floor(Number(elem.temperature.split('°')[0]-32)/1.8))+'°Celsius'} in ${elem.city.split(' ').map(fs=>fs[0].toUpperCase()+fs.slice(1)).join(' ')}, ${elem.state.split(' ').map(fs=>fs[0].toUpperCase()+fs.slice(1)).join(' ')}`))
    return r
}