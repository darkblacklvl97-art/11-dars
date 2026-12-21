// Func25. N sonining musbat bo'luvchilari soni va yig'indisini chiqaruvchi getDividersNumberAndSum(N). QYM.

function getDividersNumberAndSum(N) {
    let count = 0;
    let summa = 0;

    for (let i = 1; i <= N; i++) {
        if (N % i === 0) {
            count++;
            summa = summa + i;
        }
    }

    console.log(count, summa);
}

let n = +prompt("N sonini kiriting:");

getDividersNumberAndSum(n);
