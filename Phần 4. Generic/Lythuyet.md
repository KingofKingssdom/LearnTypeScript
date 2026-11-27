# I. Generic chung cho một kiểu dữ liệu
Ví dụ có một hàm ```getRandomNumberElement()```
để lấy các chữ như này 
```ts
function getRandomNumberElement(items: number[]): number {
    let randomIndex = Math.floor(Math.random() * items.length);
    return items[randomIndex];
}

// Gọi hàm
let numbers = [1, 5, 7, 4, 2, 9];
console.log(getRandomNumberElement(numbers));
```
Sau này muốn đổi kiểu dữ liệu number thành chuỗi thì phải viết lại một hàm khác
```ts
function getRandomStringElement(items: string[]): string {
    let randomIndex = Math.floor(Math.random() * items.length);
    return items[randomIndex];
}
// Gọi hàm
let colors = ['red', 'green', 'blue'];
console.log(getRandomStringElement(colors));
```

Sử dụng Generic cho phép tạo kiểu dữ liệu tùy chọn
```ts
function getRandomElement<T>(items: T[]): T {
    let randomIndex = Math.floor(Math.random() * items.length);
    return items[randomIndex];
}
// Gọi hàm 
let numbers = [1, 5, 7, 4, 2, 9];
let randomEle = getRandomElement<number>(numbers); 
console.log(randomEle);
```
# II. Generic chung cho nhiều kiểu dữ liệu
Ví dụ Thể hiện nhiều kiểu dữ liệu
```ts
function merge<U, V>(obj1: U, obj2: V) {
    return {
        ...obj1,
        ...obj2
    };
}
```