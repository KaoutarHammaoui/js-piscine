function defaultCurry(ob1){
    return function(ob2){
        return ob2!==undefined? {...ob1,...ob2}: ob1
    }
}
function mapCurry(fn){
    return function (ob){
        const arr= Object.entries(ob)
        return Object.fromEntries(arr.map(([key,val])=>fn([key,val])))
    }
}

function reduceCurry(fn){
    return function(ob,c){
        const arr=Object.entries(ob)
        return c!==undefined? arr.reduce(fn,c) : arr.reduce(fn)
    }
}

function filterCurry(fn){
    return function(ob){
        const arr= Object.entries(ob)
        return Object.fromEntries(arr.filter(fn))
    }
}

function reduceScore(ob,c=0){
    const useingforsse= filterCurry((([key,value])=>value.isForceUser))(ob)
    return reduceCurry((acc,[key,value])=>acc+value.shootingScore+value.pilotingScore)(useingforsse,c);
}

function filterForce(ob){
    const filtred= filterCurry(([key,val])=>val.shootingScore>=80 && val.isForceUser)(ob)
    return filtred
}
function mapAverage(ob){
    const mapped= mapCurry(([key,val])=>[key,{...val, averageScore: (val.shootingScore+val.pilotingScore)/2 }])(ob)
    return mapped
}
// console.log(JSON.stringify(defaultCurry({
//   http: 403,
//   connection: 'close',
//   contentType: 'multipart/form-data',
// },{
//   http: 200,
//   connection: 'open',
//   requestMethod: 'GET'
// })))

// console.log(defaultCurry({ http: 403 }))