let a = 5;
let b = 10;
console.log('giá trị của a là: ' + a);
console.log('giá trị của b là: ' + b);
console.log('Tổng 2 số là: ' + (a + b));
console.log('Hiệu 2 số là: ' + (a - b));
console.log('Tích 2 số là: ' + (a * b));
console.log('Thương 2 số là: ' + (a / b));
console.log('Số dư 2 số là: ' + (a % b));

// a++, ++a, a--, --a 
let c = a++; // gán c = a, rồi mới tăng giá trị của a lên 1
let d = ++b; // tăng giá trị của b lên 1, rồi mới gán d = b
console.log('Giá trị của c: ' + c);
console.log('Giá trị của d: ' + d);

// toán tử so sánh, sẽ trả về giá trị boolean (true hoặc false)
console.log('a > b: ' + (a > b));
console.log('a < b: ' + (a < b));
console.log('a >= b: ' + (a >= b)); // a lớn hơn hoặc bằng b
console.log('a <= b: ' + (a <= b)); // a nhỏ hơn hoặc bằng b
// console.log('a <== b: ' + (a <== b)); 

console.log('a == b: ' + (a == b)); // so sánh giá trị, không so sánh kiểu dữ liệu
console.log('a === b: ' + (a === b)); // so sánh giá trị và kiểu dữ liệu, nên dùng cái này
console.log('a != b: ' + (a != b)); // so sánh giá trị, không so sánh kiểu dữ liệu
console.log('a !== b: ' + (a !== b)); // so sánh giá trị và kiểu dữ liệu
console.log('a == 5: ' + (a == 5));
console.log('a === 5: ' + (a === 6));
// !==, ===, "3"+5=35 : các phần này chỉ xuất hiện ở js, ngôn ngữ khác không có, nên cần lưu ý khi học các ngôn ngữ khác.

// in ra console với màu sắc và kích thước khác nhau
console.log("%ccảnh báo", "color: red; font-size: 20px; font-weight: bold;");

// ${} là cú pháp của template string, giúp chèn giá trị của biến vào trong chuỗi
console.log(`giá trị của a là: ${a}`);
console.log(`giá trị của b là: ${b}`);
const name = "Nguyễn Văn A";
const age = 20;
console.log(`Tên tôi là: ${name}, tôi ${age} tuổi`);