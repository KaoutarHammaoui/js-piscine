function sameAmount(a,reg1,reg2){
    // const regex1=reg1/g 
    const regex1=new RegExp(reg1,"g");
    const regex2=new RegExp(reg2,'g');
    const match1=a.match(regex1)?.length || []
    const match2=a.match(regex2)?.length || []
    return match1===match2

}
// console.log(sameAmount('hey hello .sdkljcfsodijc',/ /))