// Func16. 1 dan N gacha sonlar ko'paytmasini qaytaruvchi factorial(N). N manfiy bo'lsa 1. QY.

function factorial(N) {
    let result = 1;

    for (let i = 1; i <= N; i++) {
        result = result * i;
    }

    return result;
}

let n = +prompt("N sonini kiriting:");

console.log(factorial(n));
