// bài tập lab 2
// Tạo hàm nhập 3 điểm số, return ra điểm trung bình của 3 điểm số đó.
function averageScore(toan, van, anh) {
    return (toan + van + anh) / 3;
}

// Hàm xêp loại học lực dựa trên điểm trung bình:
function getGrade(average) {
    if (average >= 8 && average <= 10) {
        return "Giỏi";
    } else if (average >= 6.5 && average < 8) {
        return "Khá";
    } else if (average >= 5 && average < 6.5) {
        return "Trung bình";
    } else {
        return "Yếu";
    }
}

const toan = 70.5;
const van = 8.0;
const anh = 9.5;

const average = averageScore(toan, van, anh); // Tính điểm trung bình, gán vào biến average
console.log("Điểm trung bình: " + average);
const grade = getGrade(average); // Gọi hàm getGrade truyển điểm trung bình vừa được tính ở bên trên, gán kết quả vào biến grade
console.log("Xếp loại: " + grade);

// --- 
for (let i = 1; i < 3; i++) {
    for (let j = 1; j < 4; j++) {
        console.log("i=" + i + ", j=" + j);
    }
    console.log("i=", i)
}

