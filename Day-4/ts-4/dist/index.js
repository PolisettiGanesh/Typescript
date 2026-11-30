"use strict";
// let name:unknown ;
Object.defineProperty(exports, "__esModule", { value: true });
// if(typeof name ==='string'){
//     console.log(name.toUpperCase());
// }
// function greet():void{
//     console.log('Good Morning !');
// }
// greet();
// let data:any = "Hello";
// console.log(data);
// data=123;
// console.log(data);
// data = true;
// console.log(data);
// data = {
//     name:'Ganesh',
//     regNo:192311268
// }
// console.log(data);
// data = [1,2,3,4,5];
// console.log(data);
// let user: any = {
//     name: "Ravi",
//     age: 25
// };
// console.log(user.name);
// console.log(user.age);
// console.log(user.email); // No TS error
// // let message: any = "Hello TypeScript";
// // console.log(message.toUpperCase());
// // console.log(message.toLowerCase());
// // console.log(message.length);
// let message: any = "Hello";
// //message.getAge(); // error
// //message.calculateSalary(); //error
// let greeting:string | number = "Gun";
// console.log(greeting);
// union types
let userId = 123;
console.log(userId);
userId = '192311268';
console.log(userId);
// narrowing a Union
function printId(id) {
    if (typeof id === 'string') {
        console.log(id.toUpperCase());
    }
    else {
        console.log(id.toFixed(2));
    }
}
printId(12);
printId('John');
//printId(true);
let value = 42; //  Here typescript won't convert number to string ,string to number whatever value given that takes here people mis understood
//Literal Types
let direction;
direction = 'left';
direction = 'right';
console.log(direction);
//It won't allow any other literal
//direction ="up";
//Real life example
let status;
status = 'success';
status = 'pending';
status = 'fulfilled';
console.log(status);
let orderStatus;
orderStatus = 'success';
console.log(orderStatus);
// let newStatus:OrderStatus = "banana"; //error
let newStatus = 'fulfilled';
console.log(newStatus);
function setSignal(signal) {
    console.log(`signal is set to ${signal} !`);
}
setSignal('red');
setSignal('yellow');
setSignal('green');
//setSignal('blue'); // error
//I have created a type Alias the value of it is literal type it contains three values
let person = 'Ganesh';
let person1 = 'Yash';
let person2 = 'Jash';
console.log(person1);
console.log(person2);
console.log(person);
const id1 = 'Yash';
const id2 = 'Ganesh';
const id3 = 'Jash';
console.log(id1);
console.log(id2);
console.log(id3);
// const user:User = {
//     id:1,  // Here string allows as well as number allows other than that nothing type will allow
//     name:'Yash',
//     email:'yash@gmsil.com',
//     isActive:true
// }
// const user:User = {
//         id:'123',  // Here string allows as well as number allows other than that nothing type will allow
//         name:'Yash',
//         email:'yash@gmsil.com',
//         isActive:true
//     }
//console.log(user);
function userDetails(id) {
    return {
        id,
        name: 'Yash',
        email: 'yash@gmsil.com',
        isActive: true,
    };
}
const data = userDetails(1);
console.log(data);
const myPayment1 = {
    method: 'Card',
    cardLast4: '2006'
};
const myPayment2 = {
    method: 'Bank',
    accountNumber: '6303641990'
};
// const myPayment3:Payment = {
//     method:'Card',
//     accountNumber:'6303641998'
// }   // error
/*
Explanation :
    Here Payment have two literal Types that can accept any one type
    so here in two properties one variable name same but one name should be different
    After creating payment objs we need to use any one type perfect we cannot mix one variable of one type another variable of other type

    | - means any one type it should accept but not two at same time
*/
function paymentMethodTransaction(payment) {
    if (payment.method === 'Card') {
        console.log(`Card ending in ${payment.cardLast4}`);
    }
    else {
        console.log(`Bank account ${payment.accountNumber}`);
    }
}
const myPayment3 = {
    method: 'Bank',
    accountNumber: '6303641990'
};
paymentMethodTransaction(myPayment3);
function findMyUserName(id) {
    if (id !== null) {
        return 'Gani';
    }
    else {
        return null;
    }
}
const myName = findMyUserName(123);
console.log(myName);
if (myName !== null) {
    console.log(myName.toUpperCase());
}
const items = ["Apple", "Banana", 1, 2, 3, "Water melon"];
console.log(items);
const numbers = [1, 2, 3, 4, 5, 6];
const names = ["Gani", "yash", "Jash"];
console.log(numbers);
console.log(names);
function userDetailsExample1(user) {
    if ('name' in user) {
        console.log(user.name);
    }
    if ('employeeId' in user) {
        console.log(user.employeeId);
    }
}
const user1 = {
    name: 'Ganesh',
    employeeId: 123
};
const user2 = {
    name: 'Ganesh',
};
userDetailsExample1(user1);
userDetailsExample1(user2);
function processPayment(payment) {
    switch (payment.method) {
        case 'Card':
            console.log(`charging card ${payment.cardLast4}`);
            break;
        case 'Upi':
            console.log(`charging upi ${payment.upiId}`);
            break;
        case 'Bank':
            console.log(`charging bank ${payment.method}`);
            break;
    }
}
const cardPayment = {
    method: 'Upi',
    amount: 12000,
    upiId: '12233334'
};
processPayment(cardPayment);
// error
// const customIntersectionPayment:CustomPayment2 = {
//     method:'Card', // error
// }
// processPayment(customIntersectionPayment);
//# sourceMappingURL=index.js.map