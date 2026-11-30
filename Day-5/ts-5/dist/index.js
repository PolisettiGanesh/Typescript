"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user = {
    id: 123,
    name: 'Ganesh',
    email: 'ganesh123@gmail.com'
};
const employee = {
    name: 'Yash',
    employeeId: 7801
};
console.log(employee.name);
console.log(employee.employeeId);
const contact = {
    name: 'Jash',
    email: 'ganeshpolisetti7801@gmail.com',
    phone: 6303641006
};
console.log(contact.name);
console.log(contact.email);
console.log(contact.phone);
const human = {
    name: 'Tapas',
    hands: 2
};
console.log(human.name);
console.log(human.hands);
const admin = {
    name: 'Keerthi',
    email: 'keerthi123@gmail.com',
    adminSince: new Date()
};
console.log(admin.name);
console.log(admin.email);
console.log(admin.adminSince);
admin.email = "keerthi7801@gmail.com";
console.log(admin.email);
// Here we can use optional and readonly property also
const admin1 = {
    name: 'Monish',
    email: 'monish123@gmail.com',
    adminSince: new Date()
};
console.log(admin1.name);
console.log(admin1.email);
console.log(admin1.adminSince);
const u1 = {
    //name:'Niyaz Bhai',
    regNo: 192311268,
    working: 'software Engineer'
};
console.log(u1.name);
console.log(u1.regNo);
console.log(u1.working);
class ConsoleLogger {
    log(message) {
        console.log(message);
    }
}
const logger = new ConsoleLogger();
logger.log('Hi Bro !');
const keyboard = {
    id: 101,
    name: 'Mechanical Product',
    price: 100,
    status: 'success',
    weightInGrams: 850
};
console.log(keyboard.id);
console.log(keyboard.name);
//# sourceMappingURL=index.js.map