function ionOut(s){
    const reg=/\w*t(?=ion)/g
    const res= s.match(reg);
   return res ? res: []
}
// console.log(ionOut('animationhey'))