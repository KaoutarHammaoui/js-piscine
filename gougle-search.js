async function queryServers(serverName, q) {
    const query = new URLSearchParams({q}).toString()
    const url1 = `/${serverName}?${query}`
    const url2 = `/${serverName}_backup?${query}`;
    return Promise.race([
        getJSON(url1),
        getJSON(url2)
    ] )
} 

async function gougleSearch(q) {
    const timeout= new Promise((_,reject)=>setTimeout(() => {
        reject(Error('timeout'))
    }, 80))
    const op = (async () => {
        const [web, image, video] = await Promise.all([
            queryServers("web", q),
            queryServers("image", q),
            queryServers("video", q)
        ])
        return { web, image, video }
    })();
    return Promise.race([op,timeout])
}


