# Kiểu dữ liệu Enum trong ts

+ Là một kiểu hằng số được khai báo theo kiểu liệt kê và có giá trị theo thứ tự từ 0 đến n
```ts
enum Month {
    Jan,
    Feb,
    Mar,
    Apr,
    May,
}
console.log(Month.Feb); // in ra là giá trị 1
```
+ Có thể gán lại giá trị cho dữ liệu đó như sau
```ts
enum Month {
    Jan = 12,
    Feb,
    Mar,
    Apr,
    May,
}
console.log(Month.Jan); // in ra là giá trị 12 thay vì mặc định là 0
console.log(Month.Feb); // Các giá trị sẽ tự tăng lên tiếp theo là 13
```