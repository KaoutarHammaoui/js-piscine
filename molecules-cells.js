function RNA(s){
    let res=""
    for(let i=0;i<s.length;i++){
         s[i]==='G'?res+='C' : s[i]==='C'?res+='G' :s[i]==='T'?res+='A' :s[i]==='A'? res+='U':res+=s[i];
    }
    return res
}

function DNA(s){
    let res=''
    for(let i=0;i<s.length;i++){
        s[i]==='C'? res+='G':s[i]==='G'?res+='C' :s[i]==='A'?res+='T' :s[i]==='U'?res+='A':res+=s[i]
    }
    return res

}

// console.log(RNA('GCTA kaoutar'))
// console.log(DNA('CGAUntcu'))