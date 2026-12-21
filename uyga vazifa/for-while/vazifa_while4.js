// While4. N ni M ga bo'lgandagi butun va qoldiq qismini bo'lish va qoldiq olishsiz toping.

let n = +prompt("N sonini kiriting:");
let m = +prompt("M sonini kiriting:");
let count = 0;

if (n > m && m > 0) {
    while (n >= m) {
        n = n - m;
        count++;
    }

    console.log(`Butun qism: ${count}`);
    console.log(`Qoldiq: ${n}`);
} else {
    alert("Sonlarni to'g'ri kiriting!");
}
