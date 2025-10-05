//3.no parameter , has return
function showhello(){
    return 'hello......'
}

function showsmile(){
    console.log('smile');
    return 'smile'
}

function showsad(){
    console.log('sad');
    return  'sad'
}

console.log(showhello()); 
console.log(showsmile());
let data = showsad()
console.log(data);