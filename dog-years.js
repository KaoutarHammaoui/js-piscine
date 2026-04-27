function dogYears(a,b){
    const Earthyear=31557600;
    let orbital;
    var dogY;

    if (a==='earth'){
        orbital=1.0;
    }else if(a==='mercury'){
        orbital= 0.2408467;
    } else if (a==='venus'){
        orbital=0.61519726;
    }  else if (a==='mars'){
        orbital=1.8808158;
    }else if (a==='jupiter'){
        orbital=11.862615;
    }else if (a==='saturn'){
        orbital=29.447498 ;
    }else if (a==='uranus'){
        orbital=84.016846;
    }else if (a==='neptune'){
        orbital=164.79132;
    }else{
        orbital=1;
    }


    dogY=(b/(Earthyear*orbital))*7;
    return Math.round(dogY*100)/100;
}

console.log(dogYears('earth',1000000000 ))
