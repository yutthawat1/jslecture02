//4.have parameter more then one , has return

function sumnumber(n1, n2){
    return n1 + n2
}

function showhelloandbye( fname, lname){
    console.log(`hello ${fname} ${lname}`)
    return `bye ${fname} ${lname}`
}

console.log(`10 + 20 = ${sumnumber(10, 20)}`);

console.log(showhelloandbye(`sombut`, `jaidee`));