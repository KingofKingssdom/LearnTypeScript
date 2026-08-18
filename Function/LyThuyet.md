# Hàm trong ts
## 1. Khai báo hàm 
```ts
function sum (a: number, b: number) : number {
    return a + b;
}
```
## 2. Tạo biến là một hàm
Khai báo một biến là kiểu hàm 
``` ts
let sum : (a: number, b: number) => number;

sum = function (a, b) {
    return a + b;
}
sum (10, 20);
```

## 3. Tham số tùy chọn trong hàm
Sử dụng dấu ? để khai báo tham số tùy chọn trong hàm
``` ts
let sum: (a: number, b: number, c?: number ) => number;

sum = function (a, b) {
    return a + b;
}
sum(10, 20);
```

**Lưu ý** 
- Nếu tham số tùy chọn nó là giá trị undefined. Nếu dùng trong hàm có hàm if( c === undefined)
- Các tham số tùy chọn phải đặt sau tham số bắt buộc
``` ts 
function sum (a: number, b: number, c?:number) {
    if(c === undefined){
        return a + b;
    }
    return a + b + c;
}
```
## 4. Tham số mặc định
Là tham số  truyền vào hàm mang giá trị mặc định nếu khi gọi hàm không truyền giá trị vào tham số đó
``` ts
function sum(a: number, b: number, c: number = 10) {
    return a + b + c;
}
```
**Lưu ý**
- Tham số mặc định thì không cần khai báo cuối hàm giống tham số tùy chọn
- Khi khai báo tham số mặc định không nằm ở cuối hàm thì gọi hàm phải truyền vào đối số đó có giá trị undefined thì mới nhận được giá trị đó

``` ts
function sum(a: number = 10, b: number, c: number = 10) {
    return a + b + c;
}
console.log(sum(undefined,20))
```
## 5. Tham số rest trong hàm
Tham số rest là tham số rải toàn bộ giá trị, phải chỉ định rõ kiểu dữ liệu là mảng (chỉ dùng mảng) sau tham số rest
``` ts
function sum(a:number ,...rest: number[]) {
    let total = 0;
    rest.forEach((num) => total += num);
    return total + a;
}
console.log(sum(10, 20, 30))
```
Sử dụng tham số rest nhưng với nhiều kiểu dữ liệu của mảng 
``` ts 
function combine(...args: (number | string)[]): [number, string] {
  let total = 0;
  let str = '';
  args.forEach((arg) => {
    if (typeof arg === 'number') {
      total += arg;
    } else if (typeof arg === 'string') {
      str += arg;
    }
  });

  return [total, str];
}

const [total, str] = combine(3, 'Happy', 2, 1, ' New Year');

console.log({ total });
console.log({ str });
```
