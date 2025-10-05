//
let data = {
    name : 'Oak',
    age : 20,
    isstudent : true,
    addess : {
        province : 'bangkok',
        contry : 'thailand'
    },
    food : ['kfc', 'pizza', 'burger']
}

console.log(data.age);
console.log(data.addess.province);
console.log(data.food[2]);
data.addess.contry = 'usa'
console.log(data.addess.contry);
console.log('.......................');
console.log(data);
console.log('.......................');

for (let key in data) {
    console.log(key);
}

console.log('......................');

for (let [key, value] of Object.entries(data)) {
    console.log(key);
    console.log(value);
}
console.log('......................');

for (let value of Object.entries(data)) {
    console.log(value);
}
console.log('......................');

for (let key of Object.entries(data)) {
    console.log(key);
}