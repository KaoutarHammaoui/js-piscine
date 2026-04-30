function reverse(s) {

    if (typeof s === 'string') {
        let reversed=""
        for(let i=s.length-1;i>=0;i--){
            reversed+=s[i];
        }
        return reversed

    } else {
        let reversed=[]
        for (let i = s.length - 1; i >= 0; i--) {
            reversed = [...reversed, s[i]]
        }
        return reversed
    }

}

// console.log(reverse(['hel','oo','pretty']))