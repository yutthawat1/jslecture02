//arrow function
//kinda same like expression

let data1 = () => {
    console.log(111);
}
const data2 = (n1, n2) => {
    console.log(n1 + n2)
    return`wow wow wow`
}

let data3 = 555
data1()
console.log(data2(100, 200))


// one parameter use () or not 
let info1 = param1 => {
    console.log(param1);
}

//ไม่จำเป็นต้องใส่ {} ถ้ามีคำสั่งเดียว
let info2 = param1 => console.log(param1);

let info3 = () => {
    return (111)
}

//หารไม่ใช้ {} ต้องไม่มี return
let info4 = () => 111