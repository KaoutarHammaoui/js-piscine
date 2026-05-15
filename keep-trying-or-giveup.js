function retry(count, callback) {
    return async function (...args) {
        let cn
        for (let i = 0; i <= count; i++) {
            try {
                return await callback(...args)
            } catch (err) {
                cn = err
            }
        }
        throw cn

    }
}

function timeout(delay, callback) {
    return async function (...args) {
        return Promise.race([
            callback(...args),
            new Promise((_, reject) =>
                setTimeout(() => reject(Error('timeout')), delay)
            )
        ])
    }
}