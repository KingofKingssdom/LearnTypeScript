# Kiểu dữ liệu Tuple
Kiểu dữ liệu này giống như mảng nhưng có lưu ý là
+ Khai báo kiểu dữ liệu theo thứ tự gì thì truyền vào đúng như vậy, nếu sai thứ tự sẽ bị lỗi
```ts
let skill: [string, number];
skill = ["Progaming",5];
```
+ Trong typescript 3.0 trở lên thì có thể sử dụng khai báo  thêm phần tử tùy chọn
``` ts
let bgColor, headerColor: [number, number, number, number?];
bgColor = [0, 255, 255, 0.5];
headerColor = [0, 255, 255];
```
Nếu không có dấu chấm hỏi ở cuối thì nó sẽ bị lỗi biên dịch khi chỉ có 3 tham số truyền vào ở biến headerColor