//identifier = name create by dev (ตัวแปร ค่าคงที่ คลาส ออปเจ็ค)
// ควรตั้งเป็น pascal case , camel case , sank case 
//         StudentScore, studentScore, studentscore/STUDENTSCORE

//code block = {}

//variable
var dti01 = 'aaa' //แก้ไขได้ global
let dti02 = 'sss' //แก้ไขได้ local ***
const dti03 = 'ddd' //แก้ไขไม่ได้ local ***

dti01 = '111'
dti02 = '222'
// dti03 = '222'

{
    var dti04 = 'fff'
    let dti05 = 'ggg'
    const dti06 = 'lll'
    
    console.log(dti01, dti02, dti03, dti04, dti06);
}
console.log(dti01, dti02, dti03, dti04);