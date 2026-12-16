// Tạo 1 mảng product 
function createPd() {
    return [
        { name: "T-shirt", price: 200, inStock: true },
        { name: "Jeans", price: 550, inStock: true },
        { name: "Sneakers", price: 1200, inStock: false },
        { name: "Jacket", price: 850, inStock: true },
        { name: "Cap", price: 120, inStock: false }
    ]
}
//In ra cả mảng
function printAll(pd) {
    console.log(pd);
}

// In ra sản phẩm thứ index
function printPd(pd, index) {
    console.log(`Sản phẩm thứ: ${index + 1}`, "là", pd[index]);
}

// Hàm thay đổi giá thành num của sp thứ index 
function changePrice(pd, index, num) {
    const p = pd[index];
    p.price = num;
}

// Hàm thêm 1 sp mới vào cuối mảng 
function addPd(pd, name, price, inStock) {
    const a = { name, price, inStock };
    pd.push(a);
}

// Hàm xoá phần tử cuối cùng của mảng 
function deleteLast(pd) {
    pd.pop();
}

// Hàm lấy sp còn hàng, dùng filter
function getInStockProducts(pd) {
    return pd.filter(function (value) {
        return value.inStock === true;
    });
    // console.log("Sản phẩm còn hàng ", f);
}

// Hàm lấy giá của sản phẩm, dùng map()
function getPrices(pd) {
    return pd.map(function (value) {
        return value.price;
    });
    //console.log("Giá của Sp ", p);
}

// hàm lấy danh sách các thuộc tính của phần tử đầu tiên dùng for in
function printProperties(pd, stt) {
    const pd0 = pd[stt];
    for (const key in pd0) {
        console.log(key, ":", pd0[key]);
    };
}

// hàm Dùng forEach( ) để in ra tất cả tên sản phẩm.
function getName(pd) {
    pd.forEach(function (value, index) {
        console.log(value.name);
    });
}
