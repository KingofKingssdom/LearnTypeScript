# Sử dụng bí danh cho kiểu dữ liệu trong ts
- Cú pháp sử dụng 
```
type alias = existingType;
```
## 1. Sử dụng với kiểu nguyên thủy
``` ts
type Name = string;

let firstName: Name;
let lastName: Name;
```
## 2. Sử dụng với object
``` ts
type Person = {
  name: string;
  age: number;
};

let person: Person = {
  name: 'John',
  age: 25
};
```
**Sử dụng kết hợp 2 đối tượng**
``` ts
type Personal = {
  name: string;
  age: number;
};

type Contact = {
  email: string;
  phone: string;
};

type Candidate = Personal & Contact;

let candidate: Candidate = {
  name: "Joe",
  age: 25,
  email: "joe@example.com",
  phone: "(408)-123-4567"
};
```