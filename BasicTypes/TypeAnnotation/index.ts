let message: string = 'Hello, World!';
console.log(message);

let array: number[] = [10, 30, 2];
console.log(array);
let person: {
    name: string;
    age: number;
} = {
    name: "Nguyễn Văn A",
    age: 25
}
console.log(person.name)

let greeting: (name: string) => string;
greeting = function (name: string) {
    return `Hello ${name}`;
}
console.log(greeting("Nam"));

let counter = 0;

function sum(a: number, b: number) {
    return a + b;
}
console.log(sum(10, 20));

