function isInterger(number){
    return number % 1 === 0;
}

function avgNumber(arr){
    let count = 0;
    let sum = 0;
    for (let i = 0; i < arr.length; i++){
        if (arr[i] % 2 !==0 && i%2 === 0){
            count++;
            sum += arr[i];
        }
    }
    return sum / count;
}
// let arr = [1,2,3,4,6,7];
// console.log(avgNumber(arr));

function main(){
    let count = 0;
    let arrMain = []
    while(count <50){
        let numberInput = +prompt("Enter a number");
        if (isInterger(numberInput)){
            arrMain.push(numberInput);
            count++;
            console.log(arrMain);
        }
    }
    document.write(avgNumber(arrMain))
}