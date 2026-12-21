// Func10. K soni N ning darajasi bo'lsa true qaytaruvchi isPowerN(K, N). K va N musbat butun sonlar. QY.

function isPowerN(K, N) {
    if (!Number.isInteger(K) || !Number.isInteger(N) || K < 1 || N < 1) {
        return false;
    }

    if (K === 1) {
        return true;
    }

    if (N === 1) {
        return false;
    }

    while (K % N === 0) {
        K = K / N;
    }

    return K === 1;
}

let k = +prompt("K sonini kiriting:");
let n = +prompt("N sonini kiriting:");

console.log(isPowerN(k, n));
