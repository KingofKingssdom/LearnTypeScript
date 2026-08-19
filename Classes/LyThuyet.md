# Class trong Ts
## 1. Tạo class trong ts
```ts
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    sleep(): void {
        console.log(`${this.name} is sleep`)
    }
}

const student1 = new Person("Huy", 24);
student1.sleep();
```
## 2. Access modifier
+ private: chỉ cho phép truy cập trong cùng một lớp
``` ts
class Person {
   private name: string;
   private age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    sleep(): void {
        console.log(`${this.name} is sleep`)
    }
}

const student1 = new Person("Huy", 24);
student1.name; // lỗi biên dịch 
```
+ public: cho phép truy cập ngoài class hoặc bất cứ đâu trong cùng một file, nếu kh chỉ định thì mặc định vẫn là public
``` ts
class Person {
    name: string;
   public age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    sleep(): void {
        console.log(`${this.name} is sleep`)
    }
}

const student1 = new Person("Huy", 24);
student1.name; // không lỗi biên dịch
student1.age; // không lỗi biên dịch
```
+ protected: cho phép truy cập trong cùng một lớp và các lớp con kế thừa từ lớp cha 

``` ts
class Person {
    protected name: string;
    private age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    sleep(): void {
        console.log(`${this.name} is sleep`)
    }
}

const student1 = new Person("Huy", 24);
student1.name;

class Child extends Person {
    study(): void{
        console.log(`${this.name} is study`);
    }
}
```
## 3. Readonly 
+ Sử dụng readonly để dánh dấu một thuộc tính trong class là bất biến
+ Nghĩa là giá trị của thuộc tính đó chỉ được sửa trong hàm tạo (constructor) và trong lúc khai báo thuộc tính đó 
``` ts
class Person {
    readonly name: string; // chỉ gán được giá trị ở đây
    private age: number;

    constructor(name: string, age: number) {
        this.name = name; // hoặc ở đây
        this.age = age;
    }
    sleep(): void {
        console.log(`${this.name} is sleep`)
    }
}

const student1 = new Person("Huy", 24); // thuộc tính  name được gán giá trị
student1.name = "Hải"; // lỗi biên dịch vì kh gán được giá trị khác
```
## 4. Phương thức getter và setter
+ Getter thì giúp trả ra giá trị của thuộc tính
+ Setter thì giúp gán giá trị của thuộc tính
``` ts
class Person {
    private _age: number;
    private _firstName: string;
    private _lastName: string;

    constructor(age: number, firstName: string, lastName: string) {
        this._age = age;
        this._firstName = firstName;
        this._lastName = lastName;
    }

    public get age() {
        return this._age;
    }

    public set age(theAge: number) {
        if (theAge <= 0 || theAge >= 200) {
            throw new Error('The age is invalid');
        }
        this._age = theAge;
    }

    public getFullName(): string {
        return `${this._firstName} ${this._lastName}`;
    }
}
const person1 = new Person(23, "Huy", "Đặng");
person1.age = 0;
console.log(person1.age); // lỗi run time ném ra ngoại lệ
```
**Lưu ý**
+ Khi chọc vào thuộc tính của đối tượng thì phương thức getter sẽ được gọi
+ Khi chọc vào thuộc tính và gán giá trị thì phương thức setter sẽ được gọi

## 5. Kế thừa trong ts
+ Sử dụng từ khóa extends để một lớp Con kế thừa lớp Cha
+ Trong lớp Con muốn kế thừa lại constructor của hàm cha thì phải sử dụng từ khóa super()
``` ts
class Employee extends Person {
    constructor(
        firstName: string,
        lastName: string,
        private jobTitle: string) {
        
        // call the constructor of the Person class:
        super(firstName, lastName);
    }
}
```
+ Các phương thức của lớp Cha đều có thể được gọi bởi lớp Con
+ Các phương thức của lớp Cha đều bị lớp con ghi đè nếu lớp con đặt tên giống lớp. Các phương thức của lớp Cha lớp con gọi lại phải đi với từ khóa **super**
+ Truy cập các thuộc tính của lớp cha sử dụng từ khóa **this**
``` ts
class Person {
    private _age: number;
    private _firstName: string;
    private _lastName: string;

    constructor(age: number, firstName: string, lastName: string) {
        this._age = age;
        this._firstName = firstName;
        this._lastName = lastName;
    }

    public get age() {
        return this._age;
    }

    public set age(theAge: number) {
        if (theAge <= 0 || theAge >= 200) {
            throw new Error('The age is invalid');
        }
        this._age = theAge;
    }

    public getFullName(): string {
        return `${this._firstName} ${this._lastName}`;
    }
}
class Employee extends Person {
    private _titleStaff: string;
    constructor(age: number, firstName: string, lastName: string, titleStaff: string) {
        super(age, firstName, lastName);
        this._titleStaff = titleStaff;
    }
    public getFullName(): string {
        return `${super.getFullName()} and I am a ${this._titleStaff}`;
    }
}
const person1 = new Person(23, "Huy", "Đặng");
const employee1 = new Employee(24, "Hải", "Nguyễn", "Fullstack Developer");
console.log(employee1.getFullName());
```
## 6. Thuộc tính static 
+ Là thuộc tính được sử dụng để có thể định một thuộc tính hoặc một phương thức có thể truy cập được thông qua tên class mà kh cần khởi tạo đối tượng
``` ts
class Person {
    static _age: number = 23;
    private _firstName: string;
    private _lastName: string;

    constructor(firstName: string, lastName: string) {
        this._firstName = firstName;
        this._lastName = lastName;
    }
    public getFullName(): string {
        return `${this._firstName} ${this._lastName}`;
    }
}
console.log(Person._age);
```
## 7. Abstract trong ts
+ Dùng để định một class là trừu tượng, và trong đó có các phương thức trừu tượng
``` ts
abstract class Person {
     _firstName: string;
     _lastName: string;

    constructor(firstName: string, lastName: string) {
        this._firstName = firstName;
        this._lastName = lastName;
    }
    abstract getFullName(): string;
}
class Employee extends Person {
    constructor(firstName: string, lastName: string) {
       super(firstName, lastName)
    }
    public getFullName(): string {
        return `${this._firstName} ${this._lastName}`;
    }
}
const person = new Person() // lỗi biên dịch vì không thể khỏi tạo đối tượng từ một lớp abstract
const employee1 = new Employee("Huy", "Đặng");
console.log(employee1.getFullName());
```