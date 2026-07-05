function foodBill(food) {
    return function(drinks) {
        return function(dessert) {
            console.log(food + drinks + dessert);
        };
    };
}

foodBill(200)(100)(80);