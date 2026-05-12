function filterValues(ob,fn){
    let res=[]
    // const arr=Object.entries(ob)
    // const vals=Object.values(ob)
    const entr= Object.entries(ob)
    for(let i=0;i<entr.length;i++){
        console.log(entr[i])
        if(fn(entr[i][1])){
            res.push(entr[i])
        }
    }
    return Object.fromEntries(res)
}

function mapValues(ob,fn){
    const arr= Object.entries(ob)  
    return Object.fromEntries(arr.map(([key,value])=> ([key,fn(value)])))
}

function reduceValues(ob,fn,c=0){
    const arr=Object.values(ob)
    return arr.reduce(fn,c)
}

// const nutritionDB = {
//     tomato:  { calories: 18,  protein: 0.9,   carbs: 3.9,   sugar: 2.6, fiber: 1.2, fat: 0.2   },
//     vinegar: { calories: 20,  protein: 0.04,  carbs: 0.6,   sugar: 0.4, fiber: 0,   fat: 0     },
//     oil:     { calories: 48,  protein: 0,     carbs: 0,     sugar: 123, fiber: 0,   fat: 151   },
//     onion:   { calories: 0,   protein: 1,     carbs: 9,     sugar: 0,   fiber: 0,   fat: 0     },
//     garlic:  { calories: 149, protein: 6.4,   carbs: 33,    sugar: 1,   fiber: 2.1, fat: 0.5   },
//     paprika: { calories: 282, protein: 14.14, carbs: 53.99, sugar: 1,   fiber: 0,   fat: 12.89 },
//     sugar:   { calories: 387, protein: 0,     carbs: 100,   sugar: 100, fiber: 0,   fat: 0     },
//     orange:  { calories: 49,  protein: 0.9,   carbs: 13,    sugar: 9,   fiber: 0.2, fat: 0.1   },
//   }
// const nutrients = { carbohydrates: 12, protein: 20, fat: 5 }

// console.log(JSON.stringify(filterValues(nutrients, (nutrient) => nutrient <= 12)))
//  console.log(mapValues(nutrients, (v) => v+1))
//   console.log(reduceValues(nutrients, (acc, cr) => acc + cr))