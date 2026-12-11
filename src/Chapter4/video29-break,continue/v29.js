// continue
for (let i = 0; i < 10; i++) {
    if (i % 2 === 0) {
        continue; // bỏ qua các số chẵn
    }
    console.log("i: " + i);
}

// break
for (let j = 0; j < 10; j++) {
    if (j === 5) {
        break; // dừng vòng lặp khi j bằng 5
    }
    console.log("j: " + j);
}