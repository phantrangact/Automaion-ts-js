console.log("Hello, World! bài 18 rồi nhé");
// number
const num1 = 10;
let num2 = 20;
console.log(num1);
console.log(num2);
console.log(num1 + num2);

// string
const str1 = "Hello";
const str2 = 'World';
console.log(str1);
console.log(str2);
console.log(str1 + " " + str2);
const str3 = `Hello ${str2}`;
console.log(str3);

// boolean
const isTrue = true;
const isFalse = false;
console.log(isTrue);
console.log(isFalse);

// undefined 
let undefinedVar; // chưa gán giá trị
console.log(undefinedVar);

// null
const nullVar = null; // gán giá trị null
console.log(nullVar);
console.log(nullVar + num2); // null được coi là 0 khi thực hiện phép toán với số
