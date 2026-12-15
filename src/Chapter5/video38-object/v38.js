// Object 
const KH1 = {
    tuoi: 39,
    gioitinh: "nu",
    sothich: "mem",
    nghenghiep: "IT"
};
console.log(KH1.tuoi);

const KH2 = {
    tuoi: 29,
    gioitinh: "nu",
    sothich: "gau",
    nghenghiep: "sale"
};
console.log(KH2.tuoi);

const arr = [KH1, KH2];
console.log(arr)

// set data them thuoc tinh 
KH1.address = "Hà nội"
console.log(KH1);

// get data
console.log(KH1.gioitinh);
console.log(KH2["sothich"]);

// xoa thuoc tinh
delete KH1.tuoi;
console.log("KH1 sau khi xoa tuoi", KH1);
// -- các method
//1. Object.keys: Trả về một mảng chứa tất cả tên thuộc tính (Keys) của object.
// Ứng dụng QA: Kiểm tra xem API response trả về có đủ các trường bắt buộc không
const K2 = Object.keys(KH2);
console.log("keys KH1 là: ", Object.keys(KH1));
console.log("keys KH2 là: ", K2)

// 2. Object.value: Trả về một mảng chứa tất cả giá trị (Values) của object.
// Ứng dụng QA: Kiểm tra nhanh xem trong object chứa thông báo lỗi form ({ email: '', phone: 'Số không hợp lệ' }) có tồn tại bất kỳ thông báo lỗi nào khác rỗng hay không.
const V2 = Object.values(KH1)
console.log("Value KH1 is: ", V2);

// 3. Object.entries(): Trả về một mảng lồng nhau gồm các cặp [key, value] 
const E1 = Object.entries(KH1);
console.log("Cặp key value of KH1: ", E1);


// --- Dung for..in va for .. of. For..in duyêt key/chỉ mục/tên thuộc tính. For..of duyệt value
const sv1 = {
    namesv: "trang",
    score: 9

}

const sv2 = {
    namesv: "Thảo",
    score: 8

}
// Dùng cho Object thông thường.
console.log("Dùng for ...in lấy các key: ");
for (const key in sv1) {
    console.log(key);
    console.log(key, sv1[key]); // lấy ra cả key và value, thường ứng dụng để in bảng
}

// Dùng for of: lưu ý không thể dùng cho Object thông thường, mà cần dùng Object.values() chuyển về mảng 
//Vòng lặp for...of chỉ hoạt động với các đối tượng có giao thức Iterable (như Array, String, Map, Set, NodeList)
console.log("Dùng for ...of lấy các value: ");
for (let value1 of Object.values(sv1)) {
    console.log(value1);
}


const arr3 = [sv1, sv2];
arr3.forEach((value, index) => {
    console.log("sinh vien thu", index, "co ten la: ", value.namesv)

});

