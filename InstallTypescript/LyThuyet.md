# Cài đặt môi trường để thực thi code typescript
+ Cài đặt Nodejs, trình biên dịch để thực thi typescript thành javascript
+ Cặt đặt IDE để soạn thảo code
## Các thư viện cài đặt typescript
Bước 1: Khởi tạo file package.json: Chạy lệnh này để tạo file quản lý gói cho dự án:
```js
npm init -y
```
Bước 2: Cài đặt tsx và typescript dạng Local: Chạy lệnh cài đặt không có cờ -g
```js
npm install -D typescript tsx
```
(Lưu ý cài đặt tsx thay vì tsc giúp thực thi code ts trên môi trường nodejs luôn)

Bước 3: Tạo file cấu hình tsconfig.json
Gõ thêm lệnh này để tạo file cấu hình chuẩn cho TypeScript:
```js
npx tsc --init
```
Cách chạy file ts nào muốn thì chỉ cần chạy lệnh
```js
npx tsx folder/file.ts
```

con nếu muốn chạy ts trên devtool thì khi tạo file.ts xong thì phải chạy lệnh
```js 
npx tsc file.ts
```
 để nó biên dịch tạo ra file.js đã rồi sau đó nó mới dùng file đó add vào script của html mới chạy đc liveServer
