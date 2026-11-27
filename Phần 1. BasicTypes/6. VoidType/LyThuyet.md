# Kiểu dữ liệu void
- Kiểu dữ liệu void biểu  thị hàm không có giá trị trả về
```  ts
function log(message): void {
    console.log(messsage);
}
```
- Nếu sử dụng kiểu dữ liệu void cho một biến, chỉ có thể gán giá trị undefined cho biến đó

``` ts
let x: void = undefined;
x = 1; // lỗi 
```