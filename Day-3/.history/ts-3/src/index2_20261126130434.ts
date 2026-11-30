let name:unknown = "Ganesh";

if(typeof name ==='string'){
    console.log(name.toUpperCase());
}

function greet():void{
    console.log('Good Morning !');
}

greet();


let data:any = "Hello";
console.log(data);

data=123;
console.log(data);

data = true;
console.log(data);

data = {
    name:'Ganesh',
    regNo:192311268
}
console.log(data);

data = [1,2,3,4,5];
console.log(data);
