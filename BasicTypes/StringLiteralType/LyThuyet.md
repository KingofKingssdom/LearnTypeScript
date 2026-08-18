# Kiểu dữ liệu string literal trong ts
- Kiểu dữ liệu này đặt giống các kiểu dữ liệu khác về cú pháp, nhưng nó cố định giá trị chuỗi cho biến đó thay vì để string chung chung, giúp gán giá trị chính xác. Kết hợp với kiểu union nữa là tạo ra một số giá trị cố định
``` ts
let mouseEvent: 'click' | 'dblclick' | 'mouseup' | 'mousedown';
mouseEvent = 'click'; // valid
mouseEvent = 'dblclick'; // valid
mouseEvent = 'mouseup'; // valid
mouseEvent = 'mousedown'; // valid
mouseEvent = 'mouseover'; // compiler error
```
- Để tối ưu hơn thì sử dụng Alias để đặt bí danh sử dụng cho dễ
``` ts
// Định nghĩa một kiểu dữ liệu mới tên là MouseEventType
type MouseEventType = 'click' | 'dblclick' | 'mouseup' | 'mousedown';

// Sử dụng kiểu vừa tạo
let event1: MouseEventType = 'click';
let event2: MouseEventType = 'mouseup';
console.log(event1)
```
