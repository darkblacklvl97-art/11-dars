// While1. A kesmaga maksimal B kesma joylashtirilganda bo'sh qismini aniqlang. Ko'paytirish va bo'lish ishlatilmasin.

let a = +prompt("A sonini kiriting:");
let b = +prompt("B sonini kiriting:");

if (a > b && b > 0) {
    while (a >= b) {
        a = a - b;
    }

    console.log(`Bo'sh qism: ${a}`);
} else {
    alert("Sonlarni to'g'ri kiriting!");
}
