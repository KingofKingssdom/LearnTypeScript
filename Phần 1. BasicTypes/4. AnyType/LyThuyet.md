# Kiểu dữ liệu Any trong ts
+ Sử dụng kiểu any để cho phép nhận vào nhiều kiểu giá trị nào
``` ts
let result: any;
result = 10;
result = "Hello";
result = [10, 2, 4];
```
+ Khi khai báo biến là kiểu dữ liệu any thì khi lấy biến đó gán cho một phương thức thì trình biên dịch ko báo lỗi gì. Nhưng nếu biến đó là khai báo kiểu object thì sẽ báo lỗi
``` ts
let result: any;
result = 10.123;
console.log(result.toFixed());
result.willExist(); //
```
Ví dụ này vẫn không báo lỗi biên dịch gì 

``` ts
let result: object;
result = 10.123;
result.toFixed();
```
sẽ báo 2 lỗi là 
```
app.ts:2:1 - error TS2322: Type 'number' is not assignable to type 'object'.
2 result = 10.123;
```

```
app.ts:3:8 - error TS2339: Property 'toFixed' does not exist on type 'object'.

3 result.toFixed();
```