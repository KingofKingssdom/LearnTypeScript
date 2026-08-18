function add(a: number | string, b: number | string): number | string {
    if (typeof a === 'number' && typeof b === 'number') {
        return a + b;
    }
    else if (typeof a === 'string' && typeof b === 'string') {
        return a.concat(b);
    }
    throw new Error("Tham số truyền vào hàm không phải là chuỗi hoặc số");
}

console.log(add(10, 20));

