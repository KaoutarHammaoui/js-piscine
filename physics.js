//f=m*a => a=f/m force=mass*accelartion

function getAcceleration(o){
    let a;
    // if (Object.keys(o).length>2){
    //     return "impossible"
    // }
    if(o.Δv>0 && o.Δt>0){
        a=o.Δv/o.Δt
        return a
    }else if(o.f>0 && o.m>0){
        a=o.f/o.m;
        return a
    } else if(o.d>0 && o.t>0){
        a=(2*o.d) / (o.t*o.t)
        return a
    }else{
        return "impossible"
    }

}


  console.log(getAcceleration({ f: 10, m: 5 }), 2)