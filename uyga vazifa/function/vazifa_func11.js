// Func11. N soni tub bo'lsa true, aks holda false qaytaruvchi isPrime(N). QY.

function isPrime(N) {
    if (N < 2 || !Number.isInteger(N)) {
        return false;
    }

    for (let i = 2; i * i <= N; i++) {
        if (N % i === 0) {
            return false;
        }
    }

    return true;
}

let n = +prompt("N sonini kiriting:");

console.log(isPrime(n));
