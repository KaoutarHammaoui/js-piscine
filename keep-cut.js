function cutFirst(s){
    return s.slice(2)
}

function cutLast(s){
    return s.slice(0,s.length-2)
}

function cutFirstLast(s){
    let fst=cutFirst(s)
    return cutLast(fst);
}
function keepFirst(s){
    return s.slice(0,2)
}
function keepLast(s){
    return s.slice(s.length-2)
}
function keepFirstLast(s){
    if (s.length <4){
        return s 
    }
    let fst=keepFirst(s)
    let lst= keepLast(s);
    return fst+lst;
}