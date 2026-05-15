function debounce(fn, wait) {
  let timedout;
  return function (...args) {
    clearTimeout(timedout);
    timedout = setTimeout(() => {
      fn(...args);
    }, wait);
  };
}

function opDebounce(fn, wait, leading) {
  // leading = false
  let timedout;
  return function (...args) {
    if (leading && !timedout) {
      fn(...args);
    }
    clearTimeout(timedout);
    timedout = setTimeout(() => {
      timedout = null;
      if (!leading) {
        fn(...args);
      }
    }, wait);
  };
}