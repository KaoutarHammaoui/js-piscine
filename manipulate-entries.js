function filterEntries(ob, fn) {
  const arr = Object.entries(ob);
  return Object.fromEntries(arr.filter(fn));
}

function mapEntries(ob, fn) {
  const arr = Object.entries(ob);
  return Object.fromEntries(arr.map(fn));
}

function reduceEntries(ob, fn, c) {
  const arr = Object.entries(ob);
  return c !== undefined ? arr.reduce(fn, c) : arr.reduce(fn);
}

function totalCalories(ob) {
  return reduceEntries(
    ob,
    (acc, [key, gr]) =>
      Math.round((acc + nutritionDB[key].calories * (gr / 100)) * 10) / 10,
    0);
}

function lowCarbs(ob) {
  return filterEntries(ob, ([key, gr]) => nutritionDB[key].carbs * (gr/100) < 50);
}

function cartTotal(ob) {
    return mapEntries(ob, ([key, gr]) => {
        const ntr = mapEntries(nutritionDB[key], ([nt, val]) => [nt, Math.round(val * (gr / 100)*1000)/1000])
        return [key,ntr]
    })
}