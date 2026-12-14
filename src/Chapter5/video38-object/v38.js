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

// --- Dung for..in va for .. of
const sv1 = {
    namesv: "trang",
    score: 9

}

const sv2 = {
    namesv: "Thảo",
    score: 8

}

const arr3 = [sv1, sv2];
arr3.forEach((value, index) => {
    console.log("sinh vien thu", index, "co ten la: ", value.namesv)

});
