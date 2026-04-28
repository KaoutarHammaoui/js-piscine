//f=m*a => a=f/m force=mass*accelartion

function getAcceleration(o){
    let a;
    // if (Object.keys(o).length>2){
    //     return "impossible"
    // }
    if(o.Δv>0 && o.Δt>0){
        a=Δv/Δt
        return a
    }else if(o.f>0 && o.m>0){
        a=o.f/o.m;
        return a
    } else if(o.d>0 && o.t>0){
        a=(2*d) / (t*t)
        return a
    }else{
        return "impossible"
    }

}


  console.log(getAcceleration({ f: 10, m: 5 }), 2)