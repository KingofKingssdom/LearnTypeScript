// Dạng 1. Type Anotation
/*Bài 1: Thêm Type Anotation cho đúng các biến dưới đây
let userName = "Minh";
let age = 25;
let isStudent = false;
let emptyValue = null;
let notAssigned = undefined;
*/
let userName: string;
let age: number;
let isStudent: boolean;
let emptyValue: null;
let notAssigned: undefined;

userName = "Minh";
age = 25;
isStudent = false;
emptyValue = null;
notAssigned = undefined;

/*Bài 2: Chú thích kiểu cho các biến sau:
skills: Mảng chứa các chuỗi (string).
grades: Mảng chứa các số (number).
mixedList: Mảng có thể chứa cả string và number.
userTuple: Tuple gồm chính xác 2 phần tử: tên (string) và năm sinh (number).*/

let skills: string[];
let grades: number[];
let mixedList: (string | number)[];
let userTuple: [string, number];

skills = ["Một", "Hai", "Ba", "Bốn"];
grades = [1, 2, 3, 4, 5];
mixedList = [1, 2, "Một", "Hai", "Ba"];
userTuple = ["Hải", 10];

/*Bài 3: Thêm Type Annotation cho tham số và kiểu trả về của các hàm sau:
function calculateTotal(price, quantity) {
  return price * quantity;
}

const greetUser = (name, title) => {
  return title ? `Xin chào ${title} ${name}` : `Xin chào ${name}`;
}

function logMessage(message) {
  console.log(message);
}
*/
function calculateTotal(price: number, quantity: number): number {
    return price * quantity;
}

const greetUser = (name: string, title: string): string => {
    return title ? `Xin chào ${title} ${name}` : `Xin chào ${name}`;
}
function logMessage(message: string): void {
    console.log(message);
}

/*Bài 4: Viết hàm formatPrice nhận vào amount: number và currency: string = "VND" (giá trị mặc định), trả về string*/
function formatPrice(amount: number, currency: string = "VND"): string {
    return `sản phẩm có số lượng ${amount} ${currency}`
}

/*Bài 5: Chú thích kiểu cho biến product có các thuộc tính:
id: number
name: string
price: number
discount: number (không bắt buộc — optional)*/

let product: {
    id: number;
    name: string;
    price: number;
    discount?: number;
}

product = {
    id: 1,
    name: "Iphone 15",
    price: 100000,
    discount: 10
}

/*Bài 6: Sử dụng Union Type và Literal Type để chú thích biến paymentStatus 
chỉ được phép nhận một trong ba giá trị chuỗi: "pending", "paid", hoặc "failed"*/

let paymentStatus: "pending" | "paid" | "failed"
paymentStatus = "pending";
paymentStatus = "paid";
paymentStatus = "failed";

// Phần 2. Hàm 
/*Bài 1: Hoàn thiện hàm buildUrl nhận vào baseUrl: string, path: string (tùy chọn), 
port: number = 3000. Hàm trả về chuỗi URL đầy đủ. Hãy thêm chú thích kiểu cho tham số và kiểu trả về.*/

function buildUrl(baseUrl: string, port: number = 3000, path?: string): string {
    return `${baseUrl}:${port}/${path}`
}
let result = buildUrl("Localhost", undefined, "product");
// console.log(result);

/*Bài 2: Viết hàm sumAll sử dụng Rest parameter (...nums) nhận nhiều số number 
và trả về tổng (number). Nếu không truyền tham số nào, hàm trả về 0 */
function sumAll(...nums: number[]): number {
    let sum = 0;
    if (nums.length > 0) {
        nums.forEach((num) => sum += num)
        return sum;
    }
    return 0;
}
let resultsum = sumAll();
// console.log(resultsum);

// Phần 3. Classes
/*Bài 1: Tạo class Book có:
Thuộc tính title: string
Thuộc tính author: string
Thuộc tính readonly isbn: string (chỉ đọc, không gán lại sau khi khởi tạo)
constructor nhận đủ 3 giá trị và gán vào thuộc tính.
Phương thức getSummary(): string trả về chuỗi dạng: "<title> - <author> (ISBN: <isbn>)"
*/
class Book {
    title: string;
    author: string;
    readonly isbn: string;
    constructor(title: string, author: string, isbn: string) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
    }
    getSummary(): string {
        return `${this.title} - ${this.author} (ISBN: ${this.isbn})`
    }
}
const book1 = new Book("Kính Vạn Hoa", "Nguyễn Nhật Ánh", "10101");
//console.log(book1.getSummary());

/*Bài 2: Tạo class BankAccount với Parameter Properties 
(khai báo và gán trực tiếp ngay trong tham số constructor):
public readonly accountNumber: string
private balance: number (mặc định là 0 nếu không truyền)
Phương thức deposit(amount: number): void cộng tiền vào balance (chỉ cộng nếu amount lớn hơn 0).
Phương thức getBalance(): number trả về số dư hiện tại.*/
class BankAccount {
    public readonly accountNumber: string;
    private balance: number = 0;
    constructor(accountNumber: string, balance?: number) {
        this.accountNumber = accountNumber;
        if (balance !== undefined)
            this.balance = balance;
    }
    public deposit(amount: number): void {
        if (amount > 0) {
            this.balance += amount;
            console.log(`Số tiền nạp vào ${amount}`)
        }
        else {
            console.log(` Số tiền nạp vào phải lớn hơn 0`)
        }
    }
    public getBalance(): number {

        return this.balance
    }
}

const account1 = new BankAccount("0292521");
account1.deposit(0);
console.log(account1.getBalance())

