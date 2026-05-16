async function getJSON(path, params={}) {
    const query = new URLSearchParams(params).toString()
    const url = query ? `${path}?${query}` : path;
    const res = await fetch(url)
    if (!res.ok) {
        throw Error(res.statusText)
    }
    const resu = await res.json()
    if (resu.error) {
        throw new Error(resu.error)
    }
    return resu.data
}