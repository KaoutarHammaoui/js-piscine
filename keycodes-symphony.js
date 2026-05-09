document.addEventListener('keydown', compose)

export function compose(e) {
    if(!e) return
    const lower = 'abcdefghijklmnopqrstuvwxyz'
    const keyEvent= e.key
    if (lower.includes(e.key)) {
        const elem = document.createElement('div')
        elem.className = 'note'
        const hue = (keyEvent.charCodeAt(0) - 97) * (360 / 26)
        elem.style.backgroundColor = `hsl(${hue}, 70%, 60%)`;
        document.body.append(elem)
        elem.textContent= e.key
    }
    if (e.key === 'Backspace') {
        const elems = document.getElementsByClassName('note')
        const lastN = elems[elems.length - 1]
        lastN.remove()
    }
    if (e.key === 'Escape') {
        const elems = [...document.getElementsByClassName("note")];
        for(let e of elems) {
            e.remove()
        }
    }
    
}
