const escapeStr=`\` \\ / " '`;
const arr=[4,'2'];
const obj={str:'is it a good day?',num:1,bool:true,undef:undefined};
const nested={arr:[4,undefined,'2'],obj:{str:'have a good luck my pretty girl',num:23,bool:true}};
Object.freeze(nested.arr);
Object.freeze(nested.obj);
Object.freeze(nested);
// console.log(escapeStr)

// nested.obj.num=3;
// nested.arr[3,undefined,'2'];
// console.log(nested.obj.num, nested.arr);
