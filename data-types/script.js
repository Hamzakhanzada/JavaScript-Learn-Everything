// Data Types

// primitive data type :-> aisi sari values jinko ko copy karna per tuma ek real copy mil jai
// string,number,boolean,bigint,undefined,null,symbol

// reference data type :-> inko copy karna per ap ko real copy nahi mila gi reference mila ga parent ka 
// Arrays, Objects, Functions
// [] {} ()

let a = 12;  // its a primitive data type hum is ki real value ko copy kar sakta ha jesa a ki value 12 ha or b ko bhi hum na 12 da di ha to jab hum a ki value change kara ga to sirf a ki hogi agar b ki kara ga to sirf b ki hogi 
let b = a;

a = a+2

let array1 = [1,2,3,4]; // refernce data type hum ki real value ka sirf reference la sakta ha like ka agar hum na array2 ma koi changes kia to wo array1 ma bhi ho jai ga like that

let array2 = array1; 

array2.pop(); // end ma sa element hat jai ga dono sa jab ka mena array2 ma sa hatai hn is ko kehta ha 

// Coercion 

console.log(5 + "5"); // 55
console.log("10" - 2); // 8

let a2 = "Hamza";
console.log(typeof a2)
let b2 = 20;
console.log(typeof b2)
let c = true;
console.log(typeof c)
let d = {};
console.log(typeof d)
let e = [];
console.log(typeof e)
let f = undefined;
console.log(typeof f)
let g = null;
console.log(typeof g)


console.log(0 == "0");
console.log(0 === "0");

//❌ Falsy → 0, "", null
//✔ Truthy → "hello", [], 1, "0"



