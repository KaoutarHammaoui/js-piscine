export function generateLetters(){
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for(let i=0;i<120;i++){
        const rn=letters[Math.floor(Math.random()*letters.length)]
        const dv=document.createElement('div')
        document.body.append(dv)
        dv.textContent=rn;
        dv.style.fontSize=`${i+11}px`
        dv.style.fontWeight= i<40? `300` : i>=40 && i<80 ? `400` : `800`
    }
}