// Func2. A va B ning o'rta arifmetik va geometrik qiymatini chiqaruvchi mean(a, b) funksiyasi. QYM.

function mean(a, b) {
    let arithmetic = (a + b) / 2;
    let geometric = Math.sqrt(a * b);

    console.log(arithmetic, geometric);
}

let a = +prompt("A sonini kiriting:");
let b = +prompt("B sonini kiriting:");

mean(a, b);
