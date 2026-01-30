const num = [1, 20, 3, 4, 15, 6, 7, 18, 19, 10, 11,12, 13, 14, 5, 16, 17, 8, 9, 2]

for(let i = 0; i < num.length; i++){
    for(let j = 0; j < num.length-1; j++){

        const a = num[j];
        const b = num[j+1];

        if(a > b){
            num[j] = b;
            num[j+1] = a;
        }
    }


}

console.log(num);