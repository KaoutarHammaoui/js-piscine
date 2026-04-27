function words(a){
    const sub=a.split(" ");
    return sub;
}

function sentence(a){
    
    return a.join(' ');
}
function yell(a){
    return a.toUpperCase();
};

function whisper(a){
    return "*"+a.toLowerCase()+"*";
}

function capitalize(a){
   return yell(a[0])+(a.slice(1).toLowerCase());
}

