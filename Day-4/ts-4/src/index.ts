// let name:unknown ;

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

let userId: string | number = 123;
console.log(userId);

userId = '192311268';
console.log(userId);

// narrowing a Union
function printId(id: string | number): void {
  if (typeof id === 'string') {
    console.log(id.toUpperCase());
  } else {
    console.log(id.toFixed(2));
  }
}
printId(12);
printId('John');
//printId(true);

let value: number | string = 42; //  Here typescript won't convert number to string ,string to number whatever value given that takes here people mis understood

//Literal Types

let direction: 'left' | 'right';
direction = 'left';
direction = 'right';
console.log(direction);

//It won't allow any other literal
//direction ="up";

//Real life example

let status: string;
status = 'success';
status = 'pending';
status = 'fulfilled';
console.log(status);

let orderStatus: 'success' | 'pending' | 'fulfilled' | 'delivered';
orderStatus = 'success';
console.log(orderStatus);
//orderStatus = 'banana';

type OrderStatus = 'success' | 'pending' | 'fulfilled' | 'delivered';

// let newStatus:OrderStatus = "banana"; //error
let newStatus: OrderStatus = 'fulfilled';
console.log(newStatus);

/*
Remember :
-------------
1. always use variable - camelCase
    always when we define custom type use first Letter Capital
*/
type Signal = 'red' | 'yellow' | 'green';

function setSignal(signal: Signal): void {
  console.log(`signal is set to ${signal} !`);
}
setSignal('red');
setSignal('yellow');
setSignal('green');
//setSignal('blue'); // error

//I have created a type Alias the value of it is literal type it contains three values

let person: string | number = 'Ganesh';
let person1: string | number = 'Yash';
let person2: string | number = 'Jash';
console.log(person1);
console.log(person2);
console.log(person);

// vs

type Person = 'Ganesh' | 'Yash' | 'Jash';
const id1: Person = 'Yash';
const id2: Person = 'Ganesh';
const id3: Person = 'Jash';
console.log(id1);
console.log(id2);
console.log(id3);

// Now Lets go type Aliases for Objects

// type User = {
//     id:number,
//     name:string,
//     address:string,
//     isActive:boolean
// }
// const user:User = {
//     id:1,
//     name:'Ganesh';
//     address:'T.sundupalle';
//     isActive:true
// }
// console.log(user);

//Real Life example

type UserId = string | number;

type User = {
  id: UserId;
  name: string;
  email: string;
  isActive: boolean;
};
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

function userDetails(id: UserId): User {
  return {
    id,
    name: 'Yash',
    email: 'yash@gmsil.com',
    isActive: true,
  };
}

const data: User = userDetails(1);
console.log(data);

// In case in future we need to pass boolean as value that id then directly add type in userId variable types that is easy

// Real Life example 2

type CardPayment = {
  method: 'Card';
  cardLast4: string;
};
type BankTransfer = {
  method: 'Bank';
  accountNumber: string;
};
type Payment = CardPayment | BankTransfer;
const myPayment1: Payment = {
  method: 'Card',
  cardLast4: '2006',
};
const myPayment2: Payment = {
  method: 'Bank',
  accountNumber: '6303641990',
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

function paymentMethodTransaction(payment: Payment): void {
  if (payment.method === 'Card') {
    console.log(`Card ending in ${payment.cardLast4}`);
  } else {
    console.log(`Bank account ${payment.accountNumber}`);
  }
}
const myPayment3: Payment = {
  method: 'Bank',
  accountNumber: '6303641990',
};
paymentMethodTransaction(myPayment3);

function findMyUserName(id: number): string | null {
  if (id !== null) {
    return 'Gani';
  } else {
    return null;
  }
}
const myName = findMyUserName(123);
console.log(myName);

if (myName !== null) {
  console.log(myName.toUpperCase());
}

//Arrays and Unions
type MixedArrays = (string | number)[];
type HomogeneousArrays = string[] | number[];

const items: MixedArrays = ['Apple', 'Banana', 1, 2, 3, 'Water melon'];
console.log(items);

const numbers: HomogeneousArrays = [1, 2, 3, 4, 5, 6];
const names: HomogeneousArrays = ['Gani', 'yash', 'Jash'];
console.log(numbers);
console.log(names);

//const fruits:HomogeneousArrays = ["Pine","Guava",123]; // error

// union(|) vs intersection(&)

type BasicUser = {
  name: string;
};
type Employee = {
  employeeId: number;
};

type UserOrEmployee = BasicUser | Employee;
type UserAndEmployee = BasicUser & Employee;
function userDetailsExample1(user: UserOrEmployee): void {

  if ('name' in user) {
    console.log(user.name);
  }
  if ('employeeId' in user) {
    console.log(user.employeeId);
  }
}
const user1: UserOrEmployee = {
  name: 'Ganesh',
  employeeId: 123,
};
const user2: UserOrEmployee = {
  name: 'Ganesh',
};
const user3: UserOrEmployee = {
  employeeId: 123,
};
// UserOrEmployee
userDetailsExample1(user1);
userDetailsExample1(user2);
userDetailsExample1(user3);

// UserAndEmployee

function userDetailsExampleIntersection1(user: UserAndEmployee) {
  console.log(user.name);
  console.log(user.employeeId);
}
const user4: UserAndEmployee = {
  name: 'Yash',
  employeeId: 7801,
};
userDetailsExampleIntersection1(user4);
// Below these two approaches error

const user5: UserAndEmployee = {
  name: 'Jash',
  employeeId: 7801,
};
userDetailsExampleIntersection1(user5);

// 2. Example

type CardPayment1 = {
  method: 'Card';
  amount: number;
  cardLast4: number;
};
type UpiPayment1 = {
  method: 'Upi';
  amount: number;
  upiId: string;
};
type BankPayment = {
  method: 'Bank';
  amount: number;
  accountNumber: number;
};

type CustomPayment1 = CardPayment1 | UpiPayment1 | BankPayment;
type CustomPayment2 = CardPayment1 & UpiPayment1 & BankPayment;

function processPayment(payment: CustomPayment1) {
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

const cardPayment: CustomPayment1 = {
  method: 'Upi',
  amount: 12000,
  upiId: '12233334',
};
processPayment(cardPayment);

// error
// const customIntersectionPayment:CustomPayment2 = {
//     method:'Card', // error

// }

// processPayment(customIntersectionPayment);

// Example 3
type UserCard = {
    name:string,
    email:string,

}

type ApiState =
  | { status: 'loading' }
  | { status: 'success'; data: User[] }
  | { status: 'error'; message: string };

function render(state: ApiState) {
  switch (state.status) {
    case 'loading':
      return 'Loading...';

    case 'success':
      return state.data.length;

    case 'error':
      return state.message;
  }
}
