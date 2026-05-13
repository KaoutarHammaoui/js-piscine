function deepCopy(ob){
   try{
       return structuredClone(ob)
   }catch{
        return Array.isArray(ob)?[...ob]:{...ob}
   }
}