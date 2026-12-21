// Func12. isPrime yordamida N gacha bo'lgan tub sonlar sonini qaytaruvchi numberOfPrime(N). QY.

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

function numberOfPrime(N) {
    let count = 0;

    for (let i = 2; i <= N; i++) {
        if (isPrime(i)) {
            count++;
        }
    }

    return count;
}

let n = +prompt("N sonini kiriting:");

console.log(numberOfPrime(n));
