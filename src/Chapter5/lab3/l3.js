/*
Yêu cầu:
Hãy tạo một mảng products chứa danh sách 5 sản phẩm, mỗi sản phẩm là một object có các thuộc tính:
name (tên sản phẩm)
price (giá sản phẩm)
inStock (true/false – còn hàng hay không)
Ví dụ:
{
  name: "T-shirt",
  price: 200,
  inStock: true
}
Hãy thực hiện:
In ra của sản phẩm đầu tiên.
Thay đổi giá sản phẩm thứ hai thành 150 và in ra danh sách tất cả sản phẩm
Thêm một sản phẩm mới vào cuối mảng và in ra danh sách tất cả sản phẩm
Xoá sản phẩm cuối cùng ra khỏi danh sách và in ra danh sách tất cả sản phẩm
Dùng forEach( ) để in ra tất cả tên sản phẩm.
Dùng map( ) để tạo mảng mới chỉ chứa giá sản phẩm.
Dùng filter( ) để lấy các sản phẩm còn hàng (inStock = true).
Dùng for...in để duyệt qua thuộc tính của sản phẩm đầu tiên.
*/
const sp1 = {
    name: "T-shirt",
    price: 200,
    inStock: true
}
console.log(sp1);

const sp2 = {
    name: "Jeans",
    price: 550,
    inStock: true
};

const sp3 = {
    name: "Sneakers",
    price: 1200,
    inStock: false
};

const sp4 = {
    name: "Jacket",
    price: 850,
    inStock: true
};

const sp5 = {
    name: "Cap",
    price: 120,
    inStock: false
};

const arrSP = [sp1, sp2, sp3, sp4, sp5];
console.log(arrSP);

// In ra sp đầu tiên 
console.log("Sp đầu tiên là: ", sp1);
// viết hàm để in ra sp bất kỳ
function Sp(n) {
    console.log("Sp đầu tiên là: ", n);
}

//2. Thay đổi giá sản phẩm thứ hai thành 150 và in ra danh sách tất cả sản phẩm
sp2.price = 150;
console.log("Sp2 sau khi thay đổi giá", sp2);
console.log("Danh sách tất cả Sp là: ", arrSP);

// Thêm một sản phẩm mới vào cuối mảng và in ra danh sách tất cả sản phẩm
const sp6 = {
    name: "Capong",
    price: 920,
    inStock: false
};
arrSP.push(sp6);
console.log("Mảng mới sau khi thêm sp6 là: ", arrSP);

// Xoá sản phẩm cuối cùng ra khỏi danh sách và in ra danh sách tất cả sản phẩm
arrSP.pop();
console.log("Mảng mới sau khi xoá phần từ cuối mảng là: ", arrSP);

// Dùng forEach( ) để in ra tất cả tên sản phẩm.
arrSP.forEach(function (value, index) {
    console.log("Sp thứ ", index, "là", value);
    console.log("Sp thứ ", index, "có tên là", value.name);
});

// Dùng map( ) để tạo mảng mới chỉ chứa giá sản phẩm.
const arrM = arrSP.map(function (value) {
    return value.price;
});
console.log(arrM);

// Dùng filter( ) để lấy các sản phẩm còn hàng (inStock = true).
const arrF = arrSP.filter(function (value) {
    return value.inStock === true;
});
console.log("Những sp mà còn hàng là: ", arrF);

// Dùng for...in để duyệt qua thuộc tính của sản phẩm đầu tiên.
for (const key in sp1) {
    console.log("thuộc tính của sp 1: ", key, sp1[key]);
};