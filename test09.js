//เชื่อมข้อมูลหลายๆตัวเข้าด้วยกัน
let data1 = 50
let data2 = 'wow'
console.log(data1+ ' sau ' +data2);
console.log(data1,'sau',data2);
console.log(`${data1} sau ${data2}`);

console.log('.....................');

// break , continue in loop
// breal = stop loop
//continue = stop roud go to next roud in loop

for(let x = 1; x <= 5; ++x){
    if (x == 3){
        break
    }
    console.log(x, 'dti');
}

console.log('.....................');

for(let y = 1; y <= 5; ++y){
    if (y == 3){
        continue
    }
    console.log(y, 'dti');
}