function* couponGenerator() {
    yield "WELCOME10";
    yield "SAVE20";
    yield "SUPER30";
    yield "MEGA50";
    return "No More Coupons";
}

let coupon = couponGenerator();

console.log(coupon.next().value);  // WELCOME10
console.log(coupon.next().value);  // SAVE20
console.log(coupon.next().value);  // SUPER30
console.log(coupon.next().value);  // MEGA50
console.log(coupon.next().value);  // No More Coupons