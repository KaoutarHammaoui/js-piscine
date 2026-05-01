function letterSpaceNumber(s){
      
   const re= s.match(/[a-zA-Z] [0-9]{1}(?![0-9a-zA-Z])/g)
   return re!=null? re :[]
}
console.log(letterSpaceNumber('example 1, example 20'))