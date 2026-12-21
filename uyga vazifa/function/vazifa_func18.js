// Func18. 1 dan N gacha juft va toq sonlar yig'indisini chiqaruvchi sumOddEven(N). QYM.

function sumOddEven(N) {
    let even = 0;
    let odd = 0;

    for (let i = 1; i <= N; i++) {
        if (i % 2 === 0) {
            even = even + i;
        } else {
            odd = odd + i;
        }
    }

    console.log(even, odd);
}

let n = +prompt("N sonini kiriting:");

sumOddEven(n);
