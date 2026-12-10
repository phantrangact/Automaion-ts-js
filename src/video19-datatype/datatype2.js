// object
const person = {
    name: "John",
    age: 30,
    address: {
        street: "123 Main St",
        city: "New York"
    }
};
console.log(person);
console.log(person.name);
console.log(person.age);
console.log(person.address.street);
console.log(person.address.city);

//array
const numbers = [1, 2, 3, 4, 5];
console.log(numbers);
console.log(numbers[0]);

//function
function greet(name) {
    return `Hello, ${name}!`;
}
console.log(greet("John"));

function add(a, b) {
    return "Tổng 2 số là: " + (a + b);
}
console.log(add(5, 10));

//date
const currentDate = new Date();
console.log(currentDate);
console.log(currentDate.getFullYear());
console.log(currentDate.getMonth() + 1);
console.log(currentDate.getDate());

//map
const map = new Map(); // khởi tạo một Map mới
map.set("name", "John"); // set key-value 
map.set("age", 30);
map.set("isStudent", true);
console.log(map);
console.log(map.get("name")); // lấy giá trị theo key
console.log(map.get("age"));
console.log(map.get("isStudent"));



//set
const set = new Set();
set.add(1);
set.add(2);
set.add(3);
console.log(set);
console.log(set.has(2)); // kiểm tra giá trị có tồn tại trong Set hay không
console.log(set.has(4));
console.log(Array.from(set)[0]); // chuyển Set thành mảng và lấy phần tử đầu tiên

const arr = [...set]; // chuyển Set thành mảng
console.log(arr[1]); // in ra giá trị của phần tử đầu tiên trong mảng
arr[1] = 5; // thay đổi giá trị của phần tử thứ 2 trong mảng
console.log(arr[1]); // in ra giá trị của phần tử thứ 2 trong mảng


// Phân biệt giữa Map và Set
// Map là một cấu trúc dữ liệu lưu trữ các cặp key-value, trong khi Set là một cấu trúc dữ liệu lưu trữ các giá trị duy nhất.
// Map cho phép lấy giá trị thông qua key, Set kiểm tra sự tồn tại của một giá trị, muốn lấy giá trị thì dùng Array.from(set) để chuyển Set thành mảng và lấy giá trị theo index.
// Map có thể chứa các cặp key-value với cùng một key nhưng khác giá trị, trong khi Set chỉ chứa các giá trị duy nhất
