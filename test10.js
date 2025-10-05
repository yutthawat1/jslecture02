//loop arrey
let data = [
    11,
    'somjai',
    true,
    555,
    {name: 'sombut', age: 20},
    [111,222,333]
]
console.log(data[1]);
console.log(data[5][1]);
console.log(data[4].name);
data[1] = 'sompong'
console.log(data[1]);
console.log('.....................');

//เข้าถึงทุกตัว 
data.forEach((item, index) => {
    console.log(item);
    console.log(index);
});

console.log('..............');

data.map((item, index) => {
    console.log(item);
    console.log(index);
});

console.log('..............');

for (let item of data) {
    console.log(item);
}
console.log('.................');
for (let index in data) {
    console.log(index);
}