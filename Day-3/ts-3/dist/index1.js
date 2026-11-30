"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log('Arrays');
const products = [
    "laptop",
    "TV",
    "Mobile",
    "Keyboard"
];
//products.push(123); // error : only string values push into his array
const numbers = [1, 2, 3, 4, 5, 6];
const names = ["Alice", "bob", "charlie", "Tej"];
const flags = [true, false, true, true, false];
console.log(numbers);
console.log(names);
console.log(flags);
// // errors not valid ❌
// numbers.push('123')
// names.push(123);
// flags.push('99.99');
// using generics also we can create arrays
const allNames = ['Apple,Banana', 'carrot', 'brinjal'];
console.log(allNames);
//instead of this approach follow another approach after this
//const items = [];
const items = [];
items.push('Gani');
items.push('Yash');
items.push('Jash');
console.log(items);
//This is Valid ✅
// function printNames(names: readonly string[]){
//     console.log(names.join(','));
// }
// printNames(['A','B','C','D'])
function printNames(names) {
    console.log(names.join(','));
    // names.push('E')//error : we cannot add element it is read only but we can read that array elements so used join method it doesn't effect main array right
}
printNames(['A', 'B', 'C', 'D']);
const mixedArray = ["Apple", 123, false, true, "Banana"];
console.log(mixedArray);
mixedArray.push(false);
mixedArray.push("Pine");
mixedArray.push("Water Melon");
//mixedArray.push(new Date()); // error  only string,number and boolean type values only push remaining type cannot able to push into array
console.log(mixedArray);
//Object Types
const user = {
    id: 1,
    name: "Ganesh",
    active: true
};
function userDetails(user) {
    console.log(user.id);
    console.log(user.name);
    console.log(user.active);
}
userDetails(user);
const employee = {
    id: 78,
    name: 'Yash',
    nickName: 'bonda'
};
console.log(employee);
console.log(employee.name);
console.log(employee.nickName);
const employee1 = {
    id: 101,
    name: 'Jash',
};
console.log(employee1);
employee1.nickName = 'Jai';
console.log(employee1);
function printEmployeeDetails(emp) {
    if (emp.nickName) {
        console.log(emp.nickName);
    }
}
printEmployeeDetails({
    id: 1,
    name: 'monish',
});
printEmployeeDetails({
    id: 1,
    name: 'Jagadheesh',
    nickName: 'jaggu'
});
const person = {
    id: 20,
    name: 'Rajesh',
    gender: 'Male',
    isLoggedIn: true
};
console.log(person);
// person.id = 20; // error : because readonly property
person.name = "Ramu";
console.log(person);
const artist1 = {
    name: 'Sai',
    address: {
        city: 'Kadapa',
        country: 'India'
    }
};
console.log(artist1);
console.log(artist1.address);
const address1 = {
    city: 'Tirupathi',
    country: 'USA'
};
const artist2 = {
    name: 'Loka',
    address: address1
};
console.log(artist2.address.city);
const myProducts = [
    {
        id: 1,
        name: 'Laptop',
        price: 120000
    },
    {
        id: 2,
        name: 'TV',
        price: 25000
    },
    {
        id: 3,
        name: 'Pc',
        price: 1000
    }
];
console.log(myProducts);
function saveDept(dept) {
    // Save here
}
saveDept({
    id: 1,
    name: "Finance",
    //address: "India" // error if we pass because we didn't the contract
});
const Coordinates = {
    x: 10,
    y: 20,
    origin: 'label'
};
function printCoordinates(point) {
    console.log(point.x, point.y);
}
printCoordinates(Coordinates);
// tuples
const address = ["Ganesh", 123];
const userEntry = ["John", 30];
console.log(address);
console.log(userEntry);
const someName = userEntry[0];
const someAge = userEntry[1];
console.log(someName);
console.log(someAge);
const point2D = [10, 10];
const point3D = [10, 10, 10];
const a = [12, 'Gani', true, false];
//const b : Command = [12,'Gani',true,false,0];
const c = [12, 'Gani', true, false, true, false];
const box = [12, 'content'];
console.log(box);
// box[0] = 12 // error readonly
function useToggle(initialState) {
    let state = initialState;
    const isToggle = () => { state = !state; };
    return [state, isToggle];
}
const [model, isModel] = useToggle(false);
console.log(model, isModel);
const response = [404, 'Not Found !'];
console.log(response);
/*
const { data: userList, loading: isUserLoading } = useFetch("/users");
const { data: itemList, loading: isItemLoading } = useFetch("/items");

Instead of this destructuring and changing alias we can use tuples directly to destructure like below
*/
// const [users, isUserLoading] = useFetch("/users");
// const [items, isItemLoading] = useFetch("/items");
//# sourceMappingURL=index1.js.map