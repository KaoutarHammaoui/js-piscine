function throttle(event, wait) {
    let waiting = false;
    return function (...args) {
        if (waiting) {
            return
        }
        event(...args)
        waiting = true
        setTimeout(() => waiting = false, wait)
    }
}
function opThrottle(event, wait, options = {}) {
  let waiting = false;
  let lsarg;
  let timedout;
  let called = false;

  return function (...args) {
    const leading = options.leading;
    const trailing = options.trailing;
    lsarg = args;

    if (!waiting) {
        debugger;
      if (leading) event(...args);
      waiting = true;
      called=false
      timedout = setTimeout(() => {
        if (trailing && called) {
          event(...lsarg);
        } else {
          waiting = false;
        }
      }, wait);
    } else {
      called = true;
    }
  };
}