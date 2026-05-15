function throttle(event, wait) {
    let waiting = false;
    return function (...args) {
        if (waiting) {
            return
        }
        event(...args)
        waiting=true
        setTimeout(()=>waiting=false, wait)
    }
}
function opThrottle(event, wait, options={}) {
    let waiting = false
    let lsarg;
    let timedout;
    return function (...args) {
        const leading = options.leading
        const trailing= options.trailing
        if (!waiting) {
            if(leading){}
            event(...args)
        }
        lsarg = args

        if (waiting) return;
        waiting = true
           timedout= setTimeout(() => {
               waiting = false;
               if (trailing) {
                   event(...lsarg)
               }
            }, wait);
    }
}