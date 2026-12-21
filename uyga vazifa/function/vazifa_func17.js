// Func17. 1 dan N gacha 3 ga bo'linadigan sonlar yig'indisini hisoblovchi getSum3(N).

function getSum3(N) {
    let summa = 0;

    for (let i = 3; i <= N; i += 3) {
        summa = summa + i;
    }

    return summa;
}

let n = +prompt("N sonini kiriting:");

console.log(getSum3(n));
