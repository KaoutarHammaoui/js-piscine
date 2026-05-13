function replica(...ob) {
    const res = Object.assign({}, ...ob)
    Object.keys(res).forEach(key => {
        const lst = [...ob].reverse().find(o => o[key] !== undefined)
        if (lst[key]?.constructor !== Object) {
            res[key] = lst[key]
            return
        }
        const src = ob.map(o => o[key]).filter(re => re?.constructor === Object)
        res[key] = src.length ? replica(...src) : res[key]

    })
    return res
}