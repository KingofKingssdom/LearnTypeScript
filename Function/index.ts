
function sum(a: number, ...rest: number[]) {
    let total = 0;
    rest.forEach((num) => total += num);
    return total + a;
}
console.log(sum(10, 20, 30))
