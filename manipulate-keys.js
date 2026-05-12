function filterKeys(ob, fn) {
    const arr = Object.entries(ob)
    const keys = Object.keys(ob)
    return Object.fromEntries(arr.filter(([key,value])=>fn(key)))
}

function mapKeys(ob, fn) {
    const arr = Object.entries(ob)
    return Object.fromEntries(arr.map(([key, value]) => ([fn(key), value])))
}

function reduceKeys(ob, fn, c ) {
    const arr = Object.keys(ob)
    return  c!==undefined? arr.reduce(fn,c) :arr.reduce(fn)
}


// const nutrients = { carbohydrates: 12, protein: 20, fat: 5 }
// console.log(filterKeys(nutrients, (key) => key.length <= 4))
// console.log(mapKeys(nutrients, (k) => `-${k}`))
// console.log(reduceKeys(nutrients, (acc, cr) =>acc.concat(', ', cr)))