    const vowels=/[aeiou]/gi
function vowelDots(s){
    const replaced=s.replace(vowels,"$&.")
    return replaced
}
console.log(vowelDots('hello girl'))