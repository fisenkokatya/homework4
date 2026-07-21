// 1 задача

function getRatingStars(rating) {
    if (rating >= 1 && rating <= 5) {
        return "★".repeat(rating);
    }
}

console.log(getRatingStars(5)); 
console.log(getRatingStars(3));  
console.log(getRatingStars(12)); 
console.log(getRatingStars(-5));


// 2 задача

function getPrice (price, discount) {
    const discountAmount = (price * discount) / 100;

    return price - discountAmount;
}

console.log(getPrice(1000, 50));
console.log(getPrice(2000, 10)); 


// 3 задача 

function depersonalize(name) {
    const firstLetter = name[0];

    const lastLetter = name[name.length - 1];

    const middleLenght = name.length - 2;

    return firstLetter + "_".repeat(middleLenght) + lastLetter;
}

console.log(depersonalize("Евгений")); 
console.log(depersonalize("Сидоров"));
console.log(depersonalize("Иванов"));


// 4 задача

function evenOddSum (numbers) {
    let evenSum = 0;
    let oddSum = 0;

    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] % 2 === 0) {
            evenSum += numbers[i];
        } else {
            oddSum += numbers[i];
        }
     }
     return [evenSum, oddSum]; 
}

console.log(evenOddSum([50, 60, 60, 45, 71]));
console.log(evenOddSum([1, 2, 3, 4]));