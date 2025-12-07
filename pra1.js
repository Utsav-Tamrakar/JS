// PRA1: Write a JavaScript function to concatenate two strings and return the result.
let a = "Utsav"; //string
let b = "Tamrakar";
let c = 8;
console.log(a + b + c);
console.log(typeof (a + b + c));
// Function to concatenate two strings
function addition() {
  return a + " " + b;
}
console.log(addition());
console.log(typeof addition);
//practice:objects using const and try to change the object and reason about it.i.e.can we change the object declared using const? result:yes we can change the object declared using const but we cannot reassign the object.
const z = {
  name: "Utsav",
  age: 21,
  city: "Dharan",
  isStudent: true,
};
console.log(z);
console.log(typeof z);

console.log(z.name);
z.age = 22; //changing the age property
z["friends"] = ["Ram", "Shyam"]; //adding a new property friends
z.country = "Nepal"; //adding a new property country
console.log(z);
// z = {               //reassigning the object will give error
/*create dictionary*/
const dict = {
  appreciate: "recognize the full worth of.",
  benevolent: "well meaning and kindly.",
  candid: "truthful and straightforward; frank.",
};
console.log(dict);
console.log(dict.candid); // to access the value of a key in the dictionary
console.log(dict["benevolent"]); //accessing using bracket notation
