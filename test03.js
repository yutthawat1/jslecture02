//operator
// + - * / % **
//comparison = true false == != > <= <= === !==
//==, != ไม่สนใจ datatype
console.log(111 == '111');

//เปรียบแทบข้อความ
console.log('sombat' < 'somjai');
console.log('bangna' >= 'bangpoo');

//===, !== สนใจ datatype
console.log(111 === '111');

//logical = !(not) &&(and) ||(or) 
// only true and false
console.log(true);
console.log(false);

//terary operator = เงื่อนไข ? ทำเมื่อเป็นจริง เงื่อนไข : ทำเมือเป็นเท็จ
let datal = 100 % 30 == '0' ? 'wowww' : 'huiiiiiiiii'
console.log(datal);

//increment/decrement
let data2 = 10
console.log(data2);
data2++
++data2
data2++
console.log(data2);

//null list coalesing operator ?? ใช้ตรวจ null / undefined
let aa =null;
let bb
let cc = 'dti sau'
console.log('..............');
console.log(aa ?? 'hello');
console.log(bb ?? 'HI');
console.log(cc ?? 'hey');