function dogYears(a,b){
    const Earthyear=b/31557600;
    let orbital;
    let dogY;

    if (a='earth'){
        orbital=1.0;
    }
    if(a='mercury'){
        orbital= 0.2408467;
    }
    if (a='venus'){
        orbital=0.61519726;
    }
      if (a='mars'){
        orbital=1.8808158;
    }
      if (a='jupiter'){
        orbital=11.862615;
    }
      if (a='saturn'){
        orbital=29.447498 ;
    }
      if (a='uranus'){
        orbital=84.016846;
    }
      if (a='neptune'){
        orbital=164.79132;
    }

    let PlanetY=Earthyear/orbital;

    dogY=PlanetY*7;

    return dogY;
}

// console.log(dogYears('earth',1.000000000 ))