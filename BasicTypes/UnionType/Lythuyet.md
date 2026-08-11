# Kiểu dữ liệu union
- Khi một biến nó có là kiểu any nghĩa là truyền vào bất kì kiểu dữ liệu nào cũng được, trình biên dịch ts tự suy đoán, nhưng đôi lúc cần phải quy định chỉ được tôi đa sử dụng một số kiểu dữ liệu quy định, quy định này được gọi là union type 
``` ts
function add(a: number | string, b: number | string): number | string {
    if (typeof a === 'number' && typeof b === 'number') {
        return a + b;
    }
    else if (typeof a === 'string' && typeof b === 'string') {
        return a.concat(b);
    }
    throw new Error("Tham số truyền vào hàm không phải là chuỗi hoặc số");
}

console.log(add(10, false)); // lỗi biên dịch ngay khi truyền tham số khác number và string
```