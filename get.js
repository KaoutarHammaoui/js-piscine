function get(src,path){   
    let pth=path.split('.')
     let sr=src
    // console.log(pth)
    for(let i=0;i<pth.length;i++){
        sr=sr[pth[i]];
        if (sr===undefined){
            return undefined
        }
    }
    // let a=pth.join('.')
    
    return sr
}

// const src = { nested: { key: 'peekaboo' } }
// const path = 'nested.key'
// console.log(src.nested.key)
// console.log(get(src, path))