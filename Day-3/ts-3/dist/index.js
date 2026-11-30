"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log('Typescript Day-3');
// A primitive(or base) is a basic value that isn't an object.
//  JavaScript has primitive values such as
// 1. string
// 2. number
// 3. boolean
// 4. bigint
// 5. symbol
// 6. null
// 7. undefined.
// These become the building blocks for more advanced types such as
// objects
// unions
// generics
// and conditional types.
const name = "Ganesh";
const num = 100;
const isLoggedIn = true;
console.log(name, num, isLoggedIn);
//string
const firstName = 'Polisetti';
const secondName = "Ganesh";
const greet = `Hi Ganesh ! Good Morning`;
console.log(firstName.toUpperCase());
// firstName.toFixed(); //! This is number method not work for string and typescript also throw error
console.log(firstName, secondName, greet);
//number
const count = 99;
const price = 99.99;
const temperature = -30;
const score = 99.9;
console.log(count, price, temperature, score);
//boolean
const isAdmin = false;
const isLoggedout = true;
console.log(isAdmin, isLoggedout);
//string vs String
const city = "Hyderabad";
const country = new String("USA");
console.log(city, country);
//null
const value = null;
/*
//Previously In Typescript previous version strictNullChecks:false so anything allowed for any type later
ex:
----
older versions
------------
const name:string = "Yash";
name=null; // valid✅

explicity need to mention in tsconfig.json inside compilerOptions obj strictNullChecks:true ,if we don't need to allow the above way

above 7 version onwards default it is true no need to mention

*/
/*
const person:string = 'Jagadheesh';
person = null;  // error Typescript wont allow
*/
//one type of value not allowed to one type in Typescript
//undefined
const phNum = undefined;
console.log(phNum);
//other than those two types any type value is not assign
let schoolName = "sri school";
schoolName = null;
console.log(schoolName);
//schoolName = 123; // error
//const userName: string | null = getUserData(); // might return null;
//userName.toLocaleLowerCase() // error username must possibly null
// typescript provides like this by default when we want any method access in the optional chaining way if there give data otherwise null
// 1. way
//userName?.toLocaleUpperCase();
//2.way
// if(userName !==null){
//     console.log(userName.toUpperCase())
// }
const users = ["Alice", "Bob", "charlie"];
const user = users.find((user) => user === "dongli");
console.log(user);
//bigInt
const bigIntNum = 91601590689n;
console.log(bigIntNum);
// symbol
const id1 = Symbol('12');
const id2 = Symbol("34");
console.log(id1 === id2);
// Special types any,unknown,void,never
//any
let someValue = "hello";
someValue.toUpperCase();
someValue.notARealMethod();
someValue.foo.bar.baz;
// unknown
let dynamicValue = "Hello World";
if (typeof dynamicValue === "string") {
    console.log(dynamicValue.toUpperCase());
}
// void
function logMessage(message) {
    console.log(message);
}
logMessage('Hi bro !');
// never
function keepAlive() {
    while (true) {
        console.log("Heartbeat...");
    }
}
function throwError(message) {
    throw new Error(message);
}
function getArea(shape) {
    switch (shape) {
        case "square":
            return 100;
        case "circle":
            return 314;
        default:
            // TypeScript knows 'shape' can only be square or circle.
            // Therefore, at this point, 'shape' is typed as 'never'.
            const _exhaustiveCheck = shape;
            return _exhaustiveCheck;
    }
}
//# sourceMappingURL=index.js.map