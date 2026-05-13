function pronoun(str = String) {
    let word = []
    let count = 0
    const pr = { i: { word: [], count: 0 }, you: { word: [], count: 0 }, he: { word: [], count: 0 }, she: { word: [], count: 0 }, it: { word: [], count: 0 }, they: { word: [], count: 0 }, we: { word: [], count: 0 } }
    const splited = str.split(' ')
    const words = str
        .toLowerCase()
        .match(/\b[a-z]+\b/g) || []
    //    console.log(splited)
    const keys = Object.keys(pr)
    for (let j = 0; j < words.length; j++) {
        if (keys.includes(words[j])) {
            pr[words[j]].count++

            if (
                words[j + 1] &&
                !keys.includes(words[j + 1])
            ) {
                pr[words[j]].word.push(words[j + 1])
            }
        }
    }
    return Object.fromEntries(
        Object.entries(pr).filter(([key, value]) => value.count > 0)
    )
    // if (splited.includes(keys[i])) {
    //     console.log(keys[i])
    //     word.push(splited[i])
    // }
}

const ex = 'Using Array Destructuring, you you can iterate through objects easily.'
console.log(JSON.stringify(pronoun(ex)))