// Redeclared 

var a = 10; //Allowed in Var
// var a = 20; // Allowed in Var

let a = 10; // One time allowed in let
// let a = 20; // second time error Uncaught SyntaxError: Identifier 'a' has already been declared

const pi = 3.14159265359; // one time allowed
// const pi = 1.3; // this is not allowd;



// Reassigned

var b = 1;  
b = 2  // Allowed

let b = 10;
b = 4 // Allowed

const c = 90;
// c = 10  // this is not allowd because constant are not redeclared and not be reassign


console.log(f); // reference error you can not access f before initialization 
// temporal zone start line number 26 to 30 



let f = 8;

console.log(h) // undefined becuase var is hoisted means hota yeh ha ka jab hum variable ko declare karta hn to wo do hisso ma to jata ha ek declare ma jo ka upar chala jata ha dosra initialization ma

// let suppose
var h = undefined
h = 7


// let is blocked scoped and const also

// what means blocked scoped ?

{
    // I create a variable inside this qurly bracket that means let block scope
    let a = 10
    console.log(a)
}


// var is functional scope 

// mtlb ka var jo ha wo sirf functions ki respect karta ha mtlb agar hum na var ko functions ka andar banaya to wo sirf functions ka andar call hoga agar hum us ko qurly brackets ka andar bana ta hn to wo globaly call ho jata ha 

function name(params) {
    var a1 = 7;
}
console.log(a1) // not allowed because ab var ko hum function ka andar hi access kr sakta hn bs na ka globally 
