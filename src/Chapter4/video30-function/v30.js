// function cộng
function add(a, b) {
    return a + b;
}
console.log("add(2, 3): " + add(2, 3)); // add(2, 3): 5
console.log("add(10, 20): " + add(10, 20)); // add(10, 20): 30
console.log("add( chuỗi 5, 5): " + add("5", 5)); // add("5", 5): "55"

// function name
function greet(name) {
    return "Hello, " + name + "!";
}
console.log(greet("Trang")); // Hello, Trang!
console.log(greet("Nguyễn")); // Hello, Nguyễn!   

// arrow function
const multiply = (x, y) => x * y;
console.log("multiply(4, 5): " + multiply("4", "5")); // multiply(4, 5): 20

const addArrow = (a, b) => a + b; // arrow function expression
console.log("addArrow(2, 3): " + addArrow(2, 3)); // addArrow(2, 3): 5
console.log("addArrow(10, 20): " + addArrow(10, 20)); // addArrow(10, 20): 30
console.log("addArrow('5', 5): " + addArrow("5", 5)); // addArrow("5", 5): "55"

// keyword return
const divide = (a, b, c) => {
    console.log("before return: " + a / b / c);
    return a / b / c;
    console.log("after return: " + a / b / c); // This line will not be executed
};
console.log("divide(10, 2, 5): " + divide(10, 2, 5)); // divide(10, 2, 5): 1

// hàm chỉ thực hiện hành động (click, log, alert, fill, log) mà không trả về giá trị thì không cần dùng return, còn hàm thực hiện tính toán và trả về giá trị thì cần dùng return.
function logMessage(message) {
    console.log("Log: " + message);
}
logMessage("This is a test message.");

// hàm Hàm tính toán hoặc lấy dữ liệu thì cần return


// Arrow function không có { } thì mặc định sẽ trả về giá trị của biểu thức bên phải =>,
const square = x => x * x;
console.log("square(5): " + square(5)); // square(5): 25

//  còn nếu có { } thì cần dùng return để trả về giá trị.
const cube = x => {
    return x * x * x;
}
console.log("cube(3): " + cube(3)); // cube(3): 27


//---- Key return ----
// mọi lệnh sau returm sẽ không được thực hiện, vì return sẽ kết thúc hàm ngay lập tức.
const testReturn = () => {
    console.log("This will be logged.");
    return "Returning from function.";
    console.log("This will NOT be logged."); // This line will not be executed
}
console.log(testReturn()); // This will be logged. Returning from function.

// Phân biệt break, continue và return:
// - break: thoát khỏi vòng lặp gần nhất
// - continue: bỏ qua phần còn lại của vòng lặp hiện tại và chuyển sang lần lặp tiếp theo
// - return: kết thúc hàm và trả về giá trị (nếu có)



//--- Phạm vi biến (Variable Scope) ---
// Biến được khai báo bên trong một hàm có phạm vi cục bộ (local scope) và chỉ có thể truy cập từ bên trong hàm đó.
// Biến được khai báo bên ngoài tất cả các hàm có phạm vi toàn cục (global scope) và có thể truy cập từ bất kỳ đâu trong mã.
let globalVar = "I am a global variable";
function testScope() {
    let localVar = "I am a local variable";
    console.log(globalVar); // I am a global variable
    console.log(localVar); // I am a local variable
}
testScope();
console.log(globalVar); // I am a global variable
//console.log(localVar); // không thể truy cập localVar vì nó được khai báo bên trong hàm testScope

// phạm vi của biến được xác định bởi vị trí khai báo của nó trong mã, không phải bởi nơi nó được gọi.
// Biến được khai báo bên trong một hàm có phạm vi cục bộ (local scope) và chỉ có thể truy cập từ bên trong hàm đó.
// Biến được khai báo bên ngoài tất cả các hàm có phạm vi toàn cục (global scope) và có thể truy cập từ bất kỳ đâu trong mã.
// Biến được khai báo bên trong một khối (block) như if, for, while có phạm vi khối (block scope) và chỉ có thể truy cập từ bên trong khối đó.
function testBlockScope() {
    if (true) {
        let blockVar = "I am a block variable";
        console.log(blockVar); // I am a block variable
    }
    //  console.log(blockVar); không thể truy cập blockVar vì nó được khai báo bên trong khối if
}   
