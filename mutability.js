// const person = {
//   name: 'Rick',
//   age: 77,
//   country: 'US',
// };
const clone1=Object.assign({},person);
const clone2=Object.assign({},person);
const samePerson=person;


person.age++;
person.country='FR';


// console.log(clone1,clone2,samePerson);