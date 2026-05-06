function filterShortStateName(arr){
    return arr.filter(elem => elem.length<7)
}

function filterStartVowel(arr){
    function isVowel(s){
        return s[0]==='a' || s[0]==='e' || s[0]==='i' || s[0]==='o' || s[0]==='u' ||s[0]==='A' || s[0]==='E' || s[0]==='I' || s[0]==='O' || s[0]==='U'
    }
    return arr.filter(elem=> isVowel(elem))
}

function filter5Vowels(arr){
    function contains(s){
        let cn=0
        for(let i=0;i<s.length;i++){
                if(s[i]==='a' || s[i]==='e' || s[i]==='i' || s[i]==='o' || s[i]==='u' ||s[i]==='A' || s[i]==='E' || s[i]==='I' || s[i]==='O' || s[i]==='U'){
                    cn++
                }
        }
        if(cn>=5){
            return true
        }
        return false
    }
    return arr.filter(elem=> contains(elem) )
}

function filter1DistinctVowel(arr){
    function check(s){
        let vowels=[]
         for(let i=0;i<s.length;i++){
            s=s.toLowerCase()
            if(s[i]==='a' || s[i]==='e' || s[i]==='i' || s[i]==='o' || s[i]==='u' ){
                if(!vowels.includes(s[i]) && vowels.length!==0){
                    return false
                }
                vowels.push(s[i])
            }
        }
        return true
    }
   return arr.filter(elem => check(elem))
}

function multiFilter(arr){
    function hasVowel(s){
        for(let i=0;i<s.length;i++){
            if(s[i]==='a' || s[i]==='e' || s[i]==='i' || s[i]==='o' || s[i]==='u' ||s[i]==='A' || s[i]==='E' || s[i]==='I' || s[i]==='O' || s[i]==='U'){
                return true
            }
        }
    }
    function startWithVowel(s){
       let fs=s.toLowerCase()
        if(fs[0]==='a' || fs[0]==='e' || fs[0]==='i' || fs[0]==='o' || fs[0]==='u'){
            return true
        }
        return false
    }

   return arr.filter(elem=> elem.capital.length>=8 && !startWithVowel(elem.name) && hasVowel(elem.tag) && elem.region!=="South")
}

// console.log(filterShortStateName(['kaoutar','he','ey','ola']))
// console.log(filterStartVowel(['kaoutar','he','ey','ola']))
// console.log(filter5Vowels(['heyeeee','kplo','koyt']))
// console.log(filter1DistinctVowel(['heyeeee','kplo','koyit']))