function interpolation({ step, start, end, callback, duration }) {
    let cn = 1
    const timedout = setInterval(() => {
        const t = (cn - 1) / step
        const x = start + (end - start) * t
        const point = cn * (duration / step)
        callback([x, point])
        cn++
        if (cn > step) {
            clearInterval(timedout)
        }
    }, (duration / step));
}


// for(let p=start;p<end;p+=step){

// }
//we should call the callback for each interpolation point wiht[distance, point]
//delay btw each callback of duration/step ; final call happens afyer duration
//duration/step==2
//(end-start)/step