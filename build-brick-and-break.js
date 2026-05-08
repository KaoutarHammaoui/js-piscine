export function build(n){
    let cn=0
    const st=setInterval(()=>{  
        if(cn<n){
        const div1=document.createElement('div')
        div1.id=`brick-${cn+1}`
        if((cn+1)%3===2){
            div1.dataset.foundation='true'
        }
        document.body.append(div1)
        cn++  
    }else{
        clearInterval(st)
    }
    },100)
}

export function repair(...ids){
    for(id of ids){
        const el=document.getElementById(id)
    }
    if(!el) continue
    const midOrNot=id.dataset.foundation==='true'
    if (midOrNot){
        id.setAttribute('data-repaired','in progress')
    }else{
         id.setAttribute('data-repaired', 'true') 
    }
}

export function destroy(){
    const elems=document.getElementsByTagName('div')
    const elem=elems.length-1
    const lastBrick=elems[elem]
    if(lastBrick){
        lastBrick.remove()
    }else{
        return 
    }
}