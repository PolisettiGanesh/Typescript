
type UserId = string | number;

type User = {
    id:UserId;
    name:string;
    email:string;
}

interface AUser {
    id:number;
    name:string;
    email:string;
}

const user:AUser = {
    id:123,
    name:'Ganesh',
    email:'ganesh123@gmail.com'
}


// Interface and Type Alias - The similarity

interface Product {
    id:number;
    name:string;
    price:number
}

type ProductType = {
    id:number;
    name:string;
    price:number
}

/*
type alias - use aliasName+Type = ProductType   -> explicitly
interface - just use name -> no need explicit type
*/

// 2. See difference between type alias vs interface

// type alias we can use more ways

type Id = number | string;
type Status = "success" | "pending" | "error";
type Formatter = (value: string) => string;
type Pair = [string,number];


// interface

// Extending interface using extends
interface Person {
    name:string;
}

interface Employee extends Person {
    employeeId:number;
}

const employee:Employee = {
    name:'Yash',
    employeeId:7801
}
console.log(employee.name);
console.log(employee.employeeId);

// Extending multiple interface

interface HasName {
    name:string;
}
interface HasEmail {
    email:string;
}

interface Contact extends HasName,HasEmail {
    phone:number;
}
const contact: Contact = {
    name:'Jash',
    email:'ganeshpolisetti7801@gmail.com',
    phone:6303641006
}
console.log(contact.name);
console.log(contact.email);
console.log(contact.phone);


// Can interface extends type alias ?

type Animal = {
    name:string;
}
interface Mammal extends Animal {
    hands:number;
}

const human:Mammal = {
    name:'Tapas',
    hands:2
}
console.log(human.name);
console.log(human.hands);

// can type alias use interface ?

interface UserProfile {
    readonly  name:string;
    email:string;
}

type AdminProfile = UserProfile & {
    adminSince:Date;
}

const admin:AdminProfile = {
    name:'Keerthi',
    email:'keerthi123@gmail.com',
    adminSince: new Date()
}
console.log(admin.name);
console.log(admin.email);
console.log(admin.adminSince);
admin.email = "keerthi7801@gmail.com";
console.log(admin.email);


// Here we can use optional and readonly property also

const admin1:AdminProfile = {
    name:'Monish',
   email:'monish123@gmail.com',
    adminSince: new Date()
}
console.log(admin1.name);
console.log(admin1.email);
console.log(admin1.adminSince);

//admin1.name = "Rajesh"; // error because used readonly property


// Lets try optional property now

interface Human {
    name?:string,
    regNo:number;
    working:string;
}
const u1:Human = {
    //name:'Niyaz Bhai',
    regNo:192311268,
    working:'software Engineer'
};
console.log(u1.name);
console.log(u1.regNo);
console.log(u1.working);



// Classes and Interfaces

interface Logger {
    log(message: string): void;
}

class ConsoleLogger implements Logger {
    log(message:string): void {
        console.log(message);
    }
}

const logger = new ConsoleLogger();
logger.log('Hi Bro !');


// Practical Example

type ProductId = number | string;

type ProductStatus =
    "success"|
    "status"|
    "error"

interface Product {
    id:number;
    name:string;
    price:number;
    status:ProductStatus;
}

interface DigitalProduct extends Product {
    downloadUrl:string;
}

type PhysicalProduct = Product & {
    weightInGrams: number;
}

const keyboard: PhysicalProduct = {
    id:101,
    name:'Mechanical Product',
    price:100,
    status:'success',
    weightInGrams:850
}
console.log(keyboard.id);
console.log(keyboard.name);
