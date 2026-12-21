// For20. N ta qator chiqaring: 1; 1 2; 1 2 3; ...; 1 2 ... N.

let n = +prompt("N sonini kiriting:");

for (let i = 1; i <= n; i++) {
    let result = "";

    for (let j = 1; j <= i; j++) {
        if (j > 1) {
            result = result + " ";
        }
        result = result + j;
    }

    console.log(result);
}
