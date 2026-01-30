const monthlySavings = (numbers, cost) => {
    
    if(!Array.isArray(numbers) || typeof cost != "number"){
        return "invalid input";
    }

    let total = 0;

    for(let i = 0; i < numbers.length; i++){
        if(numbers[i] >= 3000){
            numbers[i] = numbers[i] - (numbers[i] * 20) / 100;
        }
        total += numbers[i];
    }

    const savings = total - cost;

    if(savings >= 0){
        return savings;
    }
    else{
        return "earn more";
    }
};




// const numbers = [900, 2700, 3400];
// const cost = 10000;
const numbers = 100;
const cost = [900, 2700, 3400];
const result = monthlySavings(numbers, cost);
console.log(result);