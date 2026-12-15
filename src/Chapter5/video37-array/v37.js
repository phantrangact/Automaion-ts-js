// Array: lưu nhiều giá trị trong 1 biến
// Khai báo mảng
const arr = [1, 2, 3, 4, 5, "hello"];
console.log(arr);
console.log(arr[0]); // truy xuất phần tử đầu tiên của mảng
console.log(arr[5]); // truy xuất phần tử thứ 6 của mảng

// Thêm phần tử vào cuối mảng
arr.push("world");
console.log("Sau khi thêm phần tử vào cuối mảng:", arr);

// Thêm phần tử vào đầu mảng
arr.unshift("hi");
console.log("Sau khi thêm phần tử vào đầu mảng:", arr);

// Thêm phần tử vào vị trí bất kỳ của mảng
arr.splice(2, 0, "new value"); // thêm "new value" vào vị trí thứ 3 của mảng
console.log("Sau khi thêm phần tử vào vị trí bất kỳ:", arr);



// Xóa phần tử cuối cùng của mảng
arr.pop();
console.log("Sau khi xóa phần tử cuối cùng:", arr);

// Xóa phần tử đầu tiên của mảng
arr.shift();
console.log("Sau khi xóa phần tử đầu tiên:", arr);

// xóa phần tử ở vị trí bất kỳ của mảng
arr.splice(2, 1); // xóa 1 phần tử ở vị trí thứ 3 của mảng   
arr.splice(2, 2); // xóa 2 phần tử ở vị trí thứ 3 của mảng
console.log("Sau khi xóa phần tử ở vị trí bất kỳ:", arr);

// --- Duyệt mảng với for loop
const arr2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i = 0; i < arr2.length; i++) {
    console.log("phần tử thứ", i + 1, ":", arr2[i]);
}

// forEach: duyệt mảng với forEach
arr2.forEach(function (value, index) {
    console.log("phần tử thứ", index + 1, ":", value);
});
// sự khác giữa for loop và forEach là forEach không thể break hoặc return ra khỏi vòng lặp, còn for loop thì có thể break hoặc return ra khỏi vòng lặp.
// dùng forEach khi muốn duyệt mảng và thực hiện 1 hành động nào đó với từng phần tử của mảng, còn for loop thì dùng khi muốn duyệt mảng và có thể break hoặc return ra khỏi vòng lặp.
// 

//arow function
arr2.forEach((value, index) => {
    console.log("phần tử thứ", index + 1, ":", value * 2);

});
console.log("Mảng cũ sau khi duyệt với forEach:", arr2); // mảng cũ không bị thay đổi

// forEach không tạo ra mảng mới mà chỉ thực hiện 1 hành động nào đó với từng phần tử của mảng cũ
arr2.forEach((value, index) => {
    arr2[index] = value * 3; // thay đổi giá trị của phần tử trong mảng cũ
});
console.log("Mảng cũ sau khi thay đổi giá trị của phần tử:", arr2); // mảng cũ bị thay đổi
// còn forEach thì không tạo ra mảng mới
//  còn dùng forEach khi muốn duyệt mảng (read) và thực hiện 1 hành động nào đó với từng phần tử của mảng.
// for có thể break hoặc return ra khỏi vòng lặp, còn forEach thì không thể break hoặc return ra khỏi vòng lặp.

//--- Các method trong array 
// 1. Biến đổi mảng với map: tạo ra 1 mảng mới từ mảng cũ
// dùng map khi muốn tạo ra 1 mảng mới từ mảng cũ (modify), cần phải gán biến cho mảng mới,
// ứng dụng: Chuyển mảng Locator[] thành mảng text string[]
const arr3 = arr2.map(function (value) {
    return value * 2;
});
console.log("Mảng mới sau khi biến đổi:", arr3);


// 2. filter: lọc ra các phần tử thỏa mãn điều kiện
// ứng dụng: Thu hẹp dữ liệu test (VD: chỉ lấy user có trạng thái ACTIVE hoặc sản phẩm đang giảm giá).
console.log("Mảng cũ trước khi lọc:", arr2);
const arr4 = arr2.filter(function (value) {
    if (value > 10 && value < 20) {
        return value; // lọc ra các phần tử lớn hơn 10 và nhỏ hơn 20
    }

});
console.log("Mảng mới sau khi lọc:", arr4);

// 3. slice(start, end): Cắt một đoạn con của mảng mà không đụng vào mảng gốc
// Ứng dụng: Lấy 5 phần tử đầu tiên để kiểm tra phân trang (Pagination) trang 1.

const arr5 = arr2.slice(0, 5);
console.log("chuoi sau khi cat", arr5);

//4. find(callback): Trả về phần tử đầu tiên khớp điều kiện (không thấy trả về undefined).
// Ứng dụn: Tìm đúng bản ghi đơn hàng theo mã orderId trong response API để kiểm tra chi tiết.
const arr6 = arr2.find(i => i === 6);
console.log(arr6);