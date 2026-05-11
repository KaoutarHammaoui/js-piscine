export function invert(ob=Object){
    return Object.fromEntries(Object.entries(ob).map(([key,val])=>[val,key]))
}