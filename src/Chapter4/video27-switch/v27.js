// switch thứ
const day = 3;
switch (day) {
    case 1:
        console.log("Today is Monday");
        break; // thoát khỏi switch nếu điều kiện đúng
    case 2:
        console.log("Today is Tuesday");
        break;
    case 3:
        console.log("Today is Wednesday");
        break;
    default:
        console.log("Invalid day");
}

// switch điểm 
const score = 85;
switch (true) {
    case score >= 90:
        console.log("Grade: A");
        break;
    case (score >= 80 && score < 90):
        console.log("Grade: B");
        break;
    case (score >= 70 && score < 80):
        console.log("Grade: C");
        break;
    default:
        console.log("Grade: F");
}