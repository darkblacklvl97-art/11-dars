// Func5. Doira yuzini qaytaruvchi areaCircle(R) funksiyasi. S = π*R². QY.

function areaCircle(R) {
    return Math.PI * R ** 2;
}

let r = +prompt("Radiusni kiriting:");

console.log(areaCircle(r));
