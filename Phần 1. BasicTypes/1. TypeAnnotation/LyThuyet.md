# Lý thuyết 
+ Sử dụng :type để có thể chèn vào kiểu dữ liệu cho biến, hoặc hằng số
+ Giá trị biến đó được gán sau type
## 1. Kiểu dữ liệu với mảng
Sử dụng dấu [ ] ngay sau type (nghĩa là sau kiểu dữ liệu)
## 2. Kiểu dữ liệu với đối tượng
Sử dụng dấu { } ngay sau dấu hai chấm, sau đó gán giá trị cho nó hoặc sử dụng kiểu type là object
## 3. Kiểu dữ liệu với hàm 
Sử dụng cú pháp 
```ts
let greeting : (name: string) => string;
```
để gán nhận vào một tham số là chuỗi và kiểu trả về cho hàm đó là kiểu dữ liệu chuỗi

## 4. Kiểu dữ liệu suy luận
+ Khai báo biến gán giá trị thì ts tự hiểu luôn kiểu dữ liệu biến đó mà kh cần : type 
+ Khai báo biến gán tham số trong hàm gán giá trị cụ thể thì khỏi cần :type cho tham số đó

**Khi nào nên dùng kiểu khai báo dùng type, khi nào không**
- Khai báo biến trước nhưng CHƯA gán giá trị ngay:
```ts
let score: number; // Phải ghi rõ, nếu không TS sẽ đoán là 'any'
score = 100;
```
- Tham số của Hàm:
```ts
function multiply(a: number, b: number) {
  return a * b;
}
```
- Định nghĩa Cấu trúc Object phức tạp / API Response:
```ts
type User = {
  id: number;
  name: string;
  email?: string; // Thuộc tính tùy chọn
};

// Annotation ở đây giúp đảm bảo object tuân thủ đúng cấu trúc User
const newUser: User = { 
  id: 1, 
  name: "Nam" 
};
```
