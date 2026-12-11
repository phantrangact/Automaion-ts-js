// Yêu cầu:Tạo các biến sau với const hoặc let (chọn phù hợp):
// fullName: tên đầy đủ (string)
// birthYear: năm sinh (number)
// isStudent: true/false
// Tính tuổi hiện tại dựa trên birthYear.
// Gợi ý: tính năm hiện tại, sử dụng:
// const today = new Date();
// const currentYear = today.getFullYear();
// In ra console theo format:
// Tên: [fullName]
// Tuổi: [calculatedAge]
// Sinh viên: [Đúng/Sai]

const fullName = "Trần Thuỳ Dung";
const birthYear = 2000;
const isStudent = true;

const today = new Date();
console.log(today); // in ra ngày hiện tại
const currentYear = today.getFullYear(); // gán năm hiện tại
console.log(currentYear);
const calculatedAge = currentYear - birthYear;// tính tuổi hiện tại dựa trên birthYear

console.log(`Tên: ${fullName}`);
console.log(`Tuổi: ${calculatedAge}`);
console.log(`Sinh viên: ${isStudent ? "Đúng" : "Sai"}`);

