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
    getInStockProducts(pd);
    getPrices(pd);
    printProperties(pd, 0);

}
main();