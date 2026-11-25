// const message:string = "This is Day-2 of Typescript"
// const num:number = 20;
// const isLoggedIn:boolean = true;
// const name:undefined = undefined;
// const data:null = null;
// const id1:symbol = Symbol("id1");
// const id2:symbol = Symbol("id2");
// const largeNum:bigint =12345678987654321n;
// console.log(message);
// console.log(num);
// console.log(isLoggedIn);
// console.log(name);
// console.log(data);
// console.log(id1);
// console.log(id2);
// console.log(largeNum);

// const fullName = "john";
// console.log(name);

// const firstName = "Polisetti";
// console.log(firstName);

// const age = 18;
// console.log(age);

// // This is good approach
// let id:number;
// id = 20;
// console.log(id);

// //This is not good approach later any type data it can hold
// let idNo;
// console.log(idNo)

// const address = "Bengalore";
// console.log(address);


/*
 Type Annotation :A type annotation is an explicit declaration that tells TypeScript what type a variable, function parameter, or return value should have.

    syntax:
                 let variableName: type = value;
*/

const address:string = "Rayachoty";
console.log(address);

const regNo:number  = 192311268;
console.log(regNo);

function greet(name:string){
    console.log(`Hi ${name} !`);
}
greet("Ganesh");


function add(a:number,b:number):number{
    return a+b;
}
const result = add(10,20);
console.log(result);


function greet2(name:string):string{
    return `Hi ${name} ! How are you`;
}
console.log(greet2("Ganesh"));

const scores : number[] = [10,20,30,40,50];
console.log(scores);

const names : string[] = ["Ganesh","Yash","Jash","Monish","Jagadheesh"];
console.log(names);

// Don't try this -  error will come
// let age: number = 25;
// age = "Hello"; // TypeScript error

/*
    Type Inference: Type inference is the process by which TypeScript automatically determines a type from the value or context, without requiring an explicit type annotation.

    syntax:
                    let variableName = value;
*/
const count =20;
console.log(count);

// Automatically inferred as string
const username = "Polisetti Ganesh";
console.log(username);

// Automatically inferred as boolean
let isLoggedIn = true;

// TypeScript infers the return type as number
function subtract(a:number,b:number ){
    return a-b;
}
console.log(subtract(20,10));


let clg = "Saveetha School of Engineering";
clg="Medical college";
console.log(clg);

// error
// let clgName = "SIMATS";
// clgName = 123;
// console.log(clgName);

const fruits = ["Apple","Banana","Promogranate","Pine Apple"];
console.log(fruits);

const zip = 3000;
console.log(zip);

let x;
console.log("X" ,typeof x);



/*
Contextual Typing
---------------------
Contextual typing is a form of type inference where TypeScript determines the type of an expression based on the location or context in which that expression is used.

In simple words:
- Type inference: TypeScript looks at the value to determine its type.
- Contextual typing: TypeScript looks at the surrounding context to determine its type.

2. Syntax
There is no special contextual typing syntax. It happens automatically when TypeScript has enough type information from the surrounding context.
*/


const numbers: number[] = [10, 20, 30, 40];
numbers.forEach((num) => {
    // num is automatically inferred as number
    console.log(num);
});

const result2 = numbers.map((num) => {
    return num * 2;
});

console.log(result);

const users = ['alice','bob','charlie'];

// Here user is automatically contextually typed as a string
users.forEach((user)=>{
    console.log(user.toUpperCase());
})


/*
Type Inference - Typescript take care  [right->left]
Type Annotation - Developer take care
Contextual Typing - Typescript take care  [left->right]
*/
