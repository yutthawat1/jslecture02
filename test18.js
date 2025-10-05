//call back function
function showhello (){
    console.log(`hello`);
}

const h1 = () => {
    return `hi.....`
}

function wow(p1, p2, p3, p4){
    console.log(`...........`)
    console.log(p1)
    p2()
    console.log(p3())
    p4()
    console.log(`.............`)
}

wow('sombut', showhello, h1, () => {console.log(`ei ei`);})