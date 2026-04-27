// const sourceObject = {
//   num: 42,
//   bool: true,
//   str: 'some text',
//   log: console.log,
// };

function get(i){
    return sourceObject[i];
}

function set(i,j){
   return sourceObject[i]=j;
}

// console.log(get('num'));
// console.log(set('str','pretty'));