//switch พิสูจน์หลานครั้ง ได้เฉพาะ เท่ากับไม่เท่ากัน เท่านั้น

let bus_no = 80

switch(bus_no){
    case 84 : console.log('go home');
                break
    case 57 : console.log('go wat');
                break
    case 123, 80 : console.log('go park');
                break
    case 515 : console.log("go pilla");
                break
    default : console.log('null');  //default ไม่มีก็ได้
}