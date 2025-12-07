/* To remember primitives we have got nnssbbu
n=Null
n=Number
s=Symbol
s=String
b=Boolean
b=Bigint
u=Undefined
Actually,primitive data types is a set of which data types in JavaScript..
Objects and functions are not primitive data types.
*/
let a = null; //null
let b = 345; //number
let c = Symbol("my symbol"); //symbol
let d = "Hello World"; //string
let e = true; //boolean
let f = BigInt("567") + BigInt("3"); //bigint
let g = undefined; //undefined
console.log(a, b, c, d, e, f, g);
console.log(typeof a);
console.log(typeof b);
console.log(typeof c);
/*Objects in JavaScript
Objects are non-primitive data types that allow us to store collections of data and more complex entities.
Objects can be created using object literals, constructors, or the Object.create() method.*/
const item = {
  Harry: true,
  Shubham: false,
  Rohan: 67,
  kush: undefined,
};
console.log(item["Harry"]);
console.log(item["Rohan"]);
