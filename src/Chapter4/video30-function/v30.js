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
