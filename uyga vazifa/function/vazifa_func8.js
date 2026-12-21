// Func8. K soni juft bo'lsa true, aks holda false qaytaruvchi isEven(K). QY.

function isEven(K) {
    return K % 2 === 0;
}

let k = +prompt("K sonini kiriting:");

console.log(isEven(k));
