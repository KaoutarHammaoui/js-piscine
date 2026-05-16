function all(obj) {
    const keys = Object.keys(obj);
  const pr = new Promise((resolve, reject) => {
    if(keys.length===0) return resolve({})
    const res = {};
    let done = 0;
    for (let i = 0; i < keys.length; i++) {
     Promise.resolve(obj[keys[i]]) 
        .then((val) => {
          res[keys[i]] = val;
          done++;
          if (done === keys.length) {
            resolve(res);
          }
        })
        .catch(reject);
    }
  });
  return pr;
}
