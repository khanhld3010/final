function isCloseNumber(number1, number2) {
    let sumNumber1=0
    for (let i = 1; i < number1; i++) {
        if (number1 % i === 0) {
            sumNumber1 += i
        }
    }
    // let sumNumber2=0
    // for (let i = 1; i < number2; i++) {
    //     if (number1 % i === 0) {
    //         sumNumber2 += i
    //     }
    // }

    return sumNumber1 === number2;
}

function main(){
    if (isCloseNumber(123, 456)){
        document.write("2 so than thiet")
    }else {
        document.write("2 so khong than thiet")
    }
}