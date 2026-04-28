// const is={}
Object.assign(is, {num: function(a){
  return  typeof a==="number"
}, nan:function(a){
    if(Number.isNaN(a)){
        return true
    }else{
        return false
    }
}, str: function(a){
    if(typeof a==="string"){
        return true
    }else{
        return false
    }
}, bool:function(a){
    if (typeof a==="boolean"){
        return true
    }else{
        return false
    }
}, undef:function(a){
    if(typeof a==="undefined"){
        return  true
    }else{
        return false
    }
}, def: function(a){
   return typeof a!=="undefined" 
}, arr: function(a){
   return Array.isArray(a)
}, obj: function(a){
    if(typeof a==="object" && a!==null && !Array.isArray(a)){
        return true
    }else{
        return false
    }
}, fun: function(a){
   return typeof a==="function"
}, truthy: function(a){
   return !this.falsy(a)
}, falsy: function(a){
    let t= typeof a
   return (a===null || t==="undefined" || a===false|| Number.isNaN(a)|| a===0|| a===-0|| a===0n|| a==="")
}

})
// console.log(is.num(4))