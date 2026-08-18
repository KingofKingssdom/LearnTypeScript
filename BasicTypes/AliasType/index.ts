type o = {
    name: string;
    age: number;
}
type u = {
    gioiTinh: boolean
}
type ketHop = o & u;
let person: ketHop = {
    name: "Huy",
    age: 25,
    gioiTinh: true
}

type person = {
    name: string,
    age: number
}
type status = {
    gender: boolean,
    address: string
}
let student: person & status;

student = {
    name: "Huy",
    age: 23,
    gender: true,
    address: "Hồ Chí Minh"
}

