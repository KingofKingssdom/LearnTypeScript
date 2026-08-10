# Kiểu dữ liệu đối tượng trong ts
## 1. Khai báo kiểu dữ liệu
- Khai báo kiểu dữ liệu bằng type là object
- Trong hàm thân cần khai báo cụ thể nếu muốn
```ts
let employee : object {
    firstName: string;
    lastName: string;
} = {
    firstName: "An",
    lastName: "Nguyễn Văn"
}
```
## 2. object và Object
Trong ts có một kiểu dữ liệu khác là Object là kiểu dữ liệu mô tả các phương thức của đối tượng ví dụ như toString(), valueOf() mà bất kể đối tượng nào cũng truy cập được

## 3. Kiểu rỗng
Kiểu rỗng kí hiệu là { } đại diện cho đối tượng không có thuộc tính, nếu truy cập thuộc tính không có thì nó sẽ bị lỗi biên dịch

## 4. Kiểu dữ liệu mảng
Trong kiểu tự suy luận thì kiểu mảng có thể khai báo như này 
``` ts
let array = [10, "T", 2, "Hai"];
```