/* var is globally scoped while let and const are block scoped
var can be updated & re-declared within its scope */
/* let can be updated but not redeclared*/
/* const cannot be updated or redeclared */
var a = 10;
var a = 20; // redeclaration is allowed

let b = "Hello";
b = "World"; // updating is allowed
// let b="JavaScript"; // redeclaration is not allowed
const c = true;
// c=false; // updating is not allowed
// const c=true; // redeclaration is not allowed
