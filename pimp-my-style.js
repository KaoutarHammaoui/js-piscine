export const styles = [
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
]

let i=0
let add=true
export function pimp(){
const btn=document.querySelector('.button')
 if(add){
   btn.classList.add(styles[i])
   i++
   if(i===styles.length){
    add=false
    btn.classList.toggle('unpimp',true)
  }
}else{
  i--
  btn.classList.remove(styles[i])
  if(i===0){
    btn.classList.toggle('unpimp',false)
    add=true
  }else{
  }
 }
}

