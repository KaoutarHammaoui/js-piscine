//f=m*a => a=f/m force=mass*accelartion

function getAcceleration(f,m,dv,dt,t,d){
    let a;
    if(dv>0 && dt>0){
        a=dv/dt
        return a
    }else if(f>0 && m>0){
        a=f/m;
        return a
    } else if(d>0 && t>0){
        a=(2*d) / (t*t)
        return a
    }else{
        return "impossible"
    }

}

// console.log(getAcceleration(10))