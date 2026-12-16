function main() {
    const pd = createPd();
    printPd(pd, 0);
    changePrice(pd, 1, 1500);
    printPd(pd, 1);
    printAll(pd);
    addPd(pd, "áo thun", 300, true);
    printAll(pd);
    deleteLast(pd);
    printAll(pd);
    const inStock = getInStockProducts(pd);
    console.log("Sản phẩm còn hàng ", inStock);
    const prices = getPrices(pd);
    console.log("Giá của sản phẩm: ", prices);
    printProperties(pd, 0);
    getName(pd);

}
main();