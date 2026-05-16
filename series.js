async function series(arr) {
    let arrRes=[]
    for (let i = 0; i < arr.length; i++){
        const res = await arr[i]()
        arrRes.push(res)
    }
  return arrRes
}