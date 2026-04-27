function isPositive(a){
     if(a>0){
        return true;
    }else{
        return false;
    }   
};

function abs(a){
    if (a<0){
        return a=a*(-1);
    }else{
        return a;
    }        
}
//  console.log(abs(0))